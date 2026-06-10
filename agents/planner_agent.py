from langchain_core.runnables import RunnableLambda
from config.llm import llm


def plan_research(data):
    query = data["query"]

    prompt = f"""
    You are an expert research planner.

    Break the following topic into
    5-10 focused research questions.

    Topic:
    {query}

    Return only the questions.
    """

    response = llm.invoke(prompt)

    return {
        "query": query,
        "research_plan": response.content
    }


planner_agent = RunnableLambda(plan_research)