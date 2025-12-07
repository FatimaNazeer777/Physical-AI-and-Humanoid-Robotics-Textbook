try:
    from langchain_core.agents import AgentExecutor
    print("Import successful from langchain_core.agents")
except ImportError:
    print("Import failed from langchain_core.agents")

try:
    from langchain.agents import AgentExecutor
    print("Import successful from langchain.agents")
except ImportError:
    print("Import failed from langchain.agents")
