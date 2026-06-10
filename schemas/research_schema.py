from pydantic import BaseModel
from typing import List


class SearchResult(BaseModel):
    title: str
    url: str
    content: str


class ScrapedDocument(BaseModel):
    url: str
    content: str


class ResearchReport(BaseModel):
    query: str
    summary: str
    key_findings: List[str]
    sources: List[str]