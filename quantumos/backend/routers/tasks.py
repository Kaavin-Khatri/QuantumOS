from contextlib import aclosing
from fastapi import APIRouter, HTTPException, WebSocket, WebSocketDisconnect
from pydantic import BaseModel
import logging
import orchestrator
import db
import json
import os

logger = logging.getLogger(__name__)
router = APIRouter()

ALLOWED_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"]
MAX_TASK_CHARS = 4000

class TaskRequest(BaseModel):
    task: str

@router.post("/run")
async def run_task(request: TaskRequest):
    try:
        result = await orchestrator.run_pipeline(request.task)
        run_id = await save(result)
        result["id"] = run_id
        return result
    except Exception as e:
        logger.exception("Battle failed")
        raise HTTPException(status_code=500, detail="The battle could not be completed.") from e

async def save(result: dict) -> int:
    return await db.save_run(
        result["task"], result["plan"], result["implementations"], result["judgment"], result["validation"]
    )


@router.websocket("/ws/battle")
async def battle_socket(socket: WebSocket):
    """Takes {"task": "..."} and sends each step of the battle as it finishes."""
    # Browsers do not apply CORS to WebSockets, so the origin is checked here.
    origin = socket.headers.get("origin")
    if origin is not None and origin not in ALLOWED_ORIGINS:
        await socket.close(code=1008)
        return
    await socket.accept()
    try:
        message = await socket.receive_json()
        task = message.get("task") if isinstance(message, dict) else None
        if not isinstance(task, str) or not task.strip() or len(task) > MAX_TASK_CHARS:
            await socket.send_json({"type": "error", "data": f"Send a task of 1 to {MAX_TASK_CHARS} characters."})
            await socket.close()
            return
        battle = orchestrator.Battle(task)
        async with aclosing(orchestrator.stream_pipeline(task)) as events:
            async for event in events:
                battle.add(event)
                await socket.send_json(event)
        await socket.send_json({"type": "done", "data": {"id": await save(battle.result)}})
        await socket.close()
    except WebSocketDisconnect:
        logger.info("Viewer left before the battle finished")
    except Exception:
        logger.exception("Battle failed")
        await socket.send_json({"type": "error", "data": "The battle could not be completed."})
        await socket.close(code=1011)


@router.get("/run/{run_id}")
async def get_run(run_id: int):
    run = await db.get_run(run_id)
    if not run:
        raise HTTPException(status_code=404, detail="Run not found")
    return run

@router.get("/demo")
async def get_demo():
    seed_path = os.path.join(os.path.dirname(__file__), "..", "..", "data", "demo_seed.json")
    if os.path.exists(seed_path):
        with open(seed_path, "r") as f:
            return json.load(f)
    return {"message": "Demo seed not found. Please run scripts/seed_demo.py first."}
