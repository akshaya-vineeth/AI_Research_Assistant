import sys
import os

sys.path.append(
    os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..")
    )
)

from tools.tavily_tool import tavily_search
from tools.bs4_scraper import scrape_page


from tools.tavily_tool import tavily_search
from tools.bs4_scraper import scrape_page


query = "Latest AI agents"

results = tavily_search(query)

print(results)

url = results[0]["url"]

content = scrape_page(url)

print(content[:1000])