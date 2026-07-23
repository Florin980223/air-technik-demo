from fastapi import FastAPI

app = FastAPI(
    title="AIR TECHNIK Digital Operations API",
    description=(
        "API for managing clients, quotes, orders, and production "
        "for AIR TECHNIK's digital operations platform."
    ),
    version="0.1.0",
)


@app.get("/health")
def health():
    return {"status": "ok"}
