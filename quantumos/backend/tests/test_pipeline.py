"""Runs the battle with a stand-in for Groq, so no key or network is needed."""
import asyncio
import json
import sys
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

import orchestrator
from agents import battle, judge, planner
from agents.validator import validate_patch

SCORE = {"correctness": 9, "maintainability": 9, "simplicity": 9, "testability": 9, "total": 36}


class FakeGroq:
    prompts: list[str] = []
    fail_judge = False

    def __init__(self, **_):
        self.chat = SimpleNamespace(completions=SimpleNamespace(create=self.create))

    async def create(self, messages, **_):
        prompt = messages[0]["content"]
        self.prompts.append(prompt)
        if "technical judge" in prompt:
            if self.fail_judge:
                raise RuntimeError("judge offline")
            reply = {"scores": {"The Veteran": SCORE}, "winner": "The Veteran"}
        elif "tech lead" in prompt:
            reply = {"subtasks": [{"id": 1, "title": "Add"}]}
        elif "Brute force" in prompt:
            raise TimeoutError("model timed out")
        else:
            reply = {"files": [{"path": "add.py", "content": "def add(a, b):\n    return a + b\n"}], "rationale": "short"}
        return SimpleNamespace(choices=[SimpleNamespace(message=SimpleNamespace(content=json.dumps(reply)))])


@pytest.fixture(autouse=True)
def fake_groq(monkeypatch):
    FakeGroq.prompts = []
    FakeGroq.fail_judge = False
    for module in (battle, judge, planner):
        monkeypatch.setattr(module, "AsyncGroq", FakeGroq)


def test_one_failed_agent_does_not_stop_the_battle():
    result = asyncio.run(orchestrator.run_pipeline("Write add()"))
    failed = [i["agent"] for i in result["implementations"] if i.get("error")]
    assert len(result["implementations"]) == 6
    assert failed == ["The Speed Demon"]
    assert result["judgment"]["winner"] == "The Veteran"
    assert result["validation"]["status"] == "PASS"


def test_the_judge_reads_the_code():
    asyncio.run(orchestrator.run_pipeline("Write add()"))
    prompt = next(p for p in FakeGroq.prompts if "technical judge" in p)
    assert "return a + b" in prompt


def test_a_failed_judge_still_gives_a_winner():
    FakeGroq.fail_judge = True
    result = asyncio.run(orchestrator.run_pipeline("Write add()"))
    assert result["judgment"]["winner"] == "The Pragmatist"


def test_the_validator_rejects_broken_python():
    result = asyncio.run(validate_patch([{"path": "x.py", "content": "def broken(:"}]))
    assert result["status"] == "FAIL"


@pytest.fixture
def client(tmp_path, monkeypatch):
    import db
    import main

    monkeypatch.setattr(db, "DB_PATH", str(tmp_path / "runs.db"))
    with TestClient(main.app) as c:
        yield c


def test_the_socket_sends_each_step_and_saves_the_battle(client):
    with client.websocket_connect("/api/ws/battle", headers={"origin": "http://localhost:3000"}) as socket:
        socket.send_json({"task": "Write add()"})
        events = []
        while not events or events[-1]["type"] != "done":
            events.append(socket.receive_json())
    assert [e["type"] for e in events] == ["plan"] + ["implementation"] * 6 + ["judgment", "validation", "done"]
    saved = client.get(f"/api/run/{events[-1]['data']['id']}").json()
    assert saved["judgment"]["winner"] == "The Veteran"


def test_the_socket_refuses_other_websites(client):
    with pytest.raises(WebSocketDisconnect):
        with client.websocket_connect("/api/ws/battle", headers={"origin": "https://evil.example"}):
            pass


@pytest.mark.parametrize("message", [{"task": " "}, {"task": 5}, {}, [], {"task": "x" * 4001}])
def test_the_socket_refuses_a_bad_task(client, message):
    with client.websocket_connect("/api/ws/battle") as socket:
        socket.send_json(message)
        assert socket.receive_json()["type"] == "error"
