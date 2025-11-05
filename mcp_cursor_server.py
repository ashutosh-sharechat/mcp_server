from mcp.server.fastmcp import FastMCP
import requests

mcp = FastMCP("docs-server")

@mcp.tool()
def list_docs() -> list[str]:
    """List available documentation topics."""
    resp = requests.get("http://localhost:4000/listDocs")
    if resp.status_code == 200:
        return resp.json().get("topics", [])
    else:
        return [f"Error: {resp.text}"]

@mcp.tool()
def get_doc(topic: str) -> str:
    """Fetch documentation content by topic name."""
    resp = requests.get(f"http://localhost:4000/getDoc?topic={topic}")
    if resp.status_code == 200:
        return resp.json().get("content", "No content found.")
    else:
        return f"Error: {resp.text}"

if __name__ == "__main__":
    mcp.run()
