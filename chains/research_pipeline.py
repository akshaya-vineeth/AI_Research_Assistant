from agents.planner_agent import planner_agent
from agents.search_agent import search_agent
from agents.scraper_agent import scraper_agent
from agents.synthesis_agent import synthesis_agent


research_pipeline = (
    planner_agent
    | search_agent
    | scraper_agent
    | synthesis_agent
)