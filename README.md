# QuantumOS

Six AI agents answer the same coding task at the same time, and a judge picks the best answer.

Built for the OpenAI × Outskill AI Builders Hackathon, where it scored 88/100.

## How it works

1. **Planner:** splits the task into subtasks, with the files and limits for each one.
2. **Six agents:** get the same plan and write their answers in parallel. Each has its own style: Pragmatist, Architect, Speed Demon, Purist, Veteran and Reasoner.
3. **Judge:** reads the code and scores each answer out of ten for correctness, maintainability, simplicity and testability, then names one winner.
4. **Validator:** parses the winner's Python files, so code with a syntax error is reported as a fail.

The API sends each step over a WebSocket, so the page fills in while the agents work.

One failed agent does not stop the others. If the judge fails, the first working answer wins.

## Run the API

You need Python 3.11 or newer and a free [Groq](https://console.groq.com) key.

```bash
cd quantumos/backend
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp ../.env.example ../.env     # then add your key
uvicorn main:app --reload
```

## Run the interface

You need Node 20.9 or newer. In a second terminal:

```bash
cd quantumos/frontend
npm install
npm run dev
```

Open http://localhost:3000. To see a sample battle without a key or the API, open http://localhost:3000/battle?demo=true.

## API

| Route | What it does |
| --- | --- |
| `POST /api/run` | Runs a battle for `{"task": "..."}` and saves it |
| `WS /api/ws/battle` | Takes `{"task": "..."}` and sends the plan, each answer, the scores and the check as they finish |
| `GET /api/run/{id}` | Returns a saved battle |
| `GET /api/demo` | Returns a sample battle, with no AI calls |

## Tests

```bash
pip install pytest httpx
pytest backend/tests           # from the quantumos folder
```

The tests use a stand-in for Groq, so they need no key.

## Built with

Next.js, React and Tailwind CSS for the interface. Python, FastAPI, Groq and SQLite for the API.
