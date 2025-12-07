
try:
    from langchain.agents.react.base import create_react_agent
    print("Import successful from langchain.agents.react.base")
except ImportError:
    print("Import failed from langchain.agents.react.base")

try:
    from langchain.agents import create_react_agent
    print("Import successful from langchain.agents")
except ImportError:
    print("Import failed from langchain.agents")
