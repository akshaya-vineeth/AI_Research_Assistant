from chains.research_pipeline import research_pipeline


def main():

    query = input("Research Topic: ")

    result = research_pipeline.invoke(
        {
            "query": query
        }
    )

    print("\n")
    print(result["report"])


if __name__ == "__main__":
    main()