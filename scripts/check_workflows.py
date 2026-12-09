"""Check the workflow files before they are published.

For every file in workflows/:
- it is valid JSON with nodes and connections;
- every connection points to a node that exists;
- every Code node runs exactly the code in nodes/ (so the files you read are the code that runs);
- no credential is stored in the file;
- the trigger is the POST webhook /lead-intake.

Standard library only:  python scripts/check_workflows.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CODE_NODE = "n8n-nodes-base.code"


def slug(name: str) -> str:
    """'Dropped by pre-checks' -> 'dropped_by_prechecks', the file name in nodes/."""
    return re.sub(r"\s+", "_", name.lower().replace("-", "")).strip("_")


def check(path: Path) -> list[str]:
    errors: list[str] = []
    wf = json.loads(path.read_text(encoding="utf-8"))
    nodes = {n["name"]: n for n in wf.get("nodes", [])}
    if not nodes or "connections" not in wf:
        return [f"{path.name}: no nodes or no connections"]

    for source, outputs in wf["connections"].items():
        if source not in nodes:
            errors.append(f"{path.name}: connection from unknown node {source!r}")
        for links in outputs.values():
            for branch in links:
                for link in branch:
                    if link["node"] not in nodes:
                        errors.append(f"{path.name}: {source!r} points to unknown node {link['node']!r}")

    for name, node in nodes.items():
        if "credentials" in node:
            errors.append(f"{path.name}: node {name!r} stores credentials")
        if node["type"] == CODE_NODE:
            js = ROOT / "nodes" / f"{slug(name)}.js"
            if not js.exists():
                errors.append(f"{path.name}: no nodes/{js.name} for Code node {name!r}")
            elif node["parameters"]["jsCode"] != js.read_text(encoding="utf-8"):
                errors.append(f"{path.name}: Code node {name!r} differs from nodes/{js.name}")

    hooks = [n for n in nodes.values() if n["type"] == "n8n-nodes-base.webhook"]
    if len(hooks) != 1 or hooks[0]["parameters"].get("path") != "lead-intake" \
            or hooks[0]["parameters"].get("httpMethod") != "POST":
        errors.append(f"{path.name}: expected one POST webhook on /lead-intake")
    return errors


def main() -> int:
    files = sorted((ROOT / "workflows").glob("*.json"))
    if not files:
        print("no workflow files found")
        return 1
    errors = [e for f in files for e in check(f)]
    for f in files:
        print(f"checked {f.name}")
    for e in errors:
        print("ERROR", e)
    print("all checks passed" if not errors else f"{len(errors)} error(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
