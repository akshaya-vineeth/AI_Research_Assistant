import sys
import os

sys.path.append(
    os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..")
    )
)

from config.llm import llm

response = llm.invoke(
    "What is a multi-agent AI system?"
)

print(response.content)