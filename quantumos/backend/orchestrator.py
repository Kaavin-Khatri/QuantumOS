from typing import AsyncIterator

from agents.battle import stream_battle
from agents.judge import judge_battle
from agents.planner import plan_task
from agents.validator import validate_patch


async def stream_pipeline(task: str) -> AsyncIterator[dict]:
    """Runs a battle and yields each result as soon as it exists.

    Order: one plan, six implementations as each agent finishes, one judgment, one validation.
    """
    plan = await plan_task(task)
    yield {"type": "plan", "data": plan}

    implementations = []
    async for implementation in stream_battle(task, plan):
        implementations.append(implementation)
        yield {"type": "implementation", "data": implementation}

    judgment = await judge_battle(plan, implementations)
    yield {"type": "judgment", "data": judgment}

    winner = judgment.get("winner")
    winning = next((i for i in implementations if i.get("agent") == winner), None)
    if winning and "files" in winning:
        validation = await validate_patch(winning["files"])
    else:
        validation = {"status": "FAIL", "checked_files": [], "notes": ["Winner not found"]}
    yield {"type": "validation", "data": validation}


class Battle:
    """Collects the events of one battle into the result that is saved and returned."""

    def __init__(self, task: str):
        self.result = {"task": task, "plan": None, "implementations": [], "judgment": None, "validation": None}

    def add(self, event: dict) -> None:
        if event["type"] == "implementation":
            self.result["implementations"].append(event["data"])
        else:
            self.result[event["type"]] = event["data"]


async def run_pipeline(task: str) -> dict:
    battle = Battle(task)
    async for event in stream_pipeline(task):
        battle.add(event)
    return battle.result
