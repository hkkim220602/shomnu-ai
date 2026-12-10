from fastapi import FastAPI

app = FastAPI(title="Shomnu Saju API")


@app.get("/")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


# app.add_middleware (
#     CORSMiddleware
# )
