from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from chains.research_pipeline import research_pipeline

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ResearchRequest(BaseModel):
    query: str


@app.get("/")
def root():
    return {"message": "Backend Running"}


@app.post("/research")
def research(request: ResearchRequest):

    result = research_pipeline.invoke(
        {
            "query": request.query
        }
    )

    return {
        "report": result["report"]
    }