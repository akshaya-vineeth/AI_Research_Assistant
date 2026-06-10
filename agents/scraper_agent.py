from langchain_core.runnables import RunnableLambda
from tools.bs4_scraper import scrape_page


def scrape_research(data):

    documents = []

    for url in data["urls"]:

        try:

            content = scrape_page(url)

            documents.append(
                {
                    "url": url,
                    "content": content
                }
            )

        except Exception as e:

            documents.append(
                {
                    "url": url,
                    "content": f"Scraping failed: {str(e)}"
                }
            )

    return {
        "query": data["query"],
        "research_plan": data.get("research_plan", ""),
        "documents": documents
    }


scraper_agent = RunnableLambda(scrape_research)