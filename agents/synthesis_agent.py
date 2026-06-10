from langchain_core.runnables import RunnableLambda
from config.llm import llm


def synthesize_research(data):

    query = data["query"]

    documents_text = ""

    for doc in data["documents"]:

        documents_text += f"""

SOURCE:
{doc['url']}

CONTENT:
{doc['content']}

=================================================
"""

    prompt = f"""
You are a senior research analyst.

Research Topic:
{query}

Research Documents:
{documents_text}

Create a professional research report.

Formatting Rules:

# Executive Summary

Provide a concise overview.

# Key Findings

Provide 5-10 important findings.

# Detailed Analysis

Provide a structured analysis.

# Strategic Insights

Discuss future implications.

# Conclusion

Summarize the research.

# References

List all source URLs.

IMPORTANT:

- Use proper markdown headings.
- Use bullet points when appropriate.
- Use clean formatting.
- Do NOT use code blocks.
- Do NOT use markdown tables.
"""

    response = llm.invoke(prompt)

    return {
        "query": query,
        "report": response.content
    }


synthesis_agent = RunnableLambda(
    synthesize_research
)