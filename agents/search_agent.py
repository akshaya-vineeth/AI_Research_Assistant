from langchain_core.runnables import RunnableLambda
from tools.tavily_tool import tavily_search


def search_research(data):

    query = data["query"]

    results = tavily_search(query)

    urls = []

    for result in results:
        if "url" in result:
            urls.append(result["url"])

    return {
        "query": query,
        "research_plan": data.get("research_plan", ""),
        "urls": urls,
        "search_results": results
    }


search_agent = RunnableLambda(search_research)