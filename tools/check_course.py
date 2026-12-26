"""從儲存庫根目錄執行 python3 tools/check_course.py，僅查本機檔案。"""
from pathlib import Path
from urllib.parse import unquote
import json
import re
import sqlite3
import subprocess

root = Path("課程教材")
units = sorted(root.glob("*/[0-9][0-9]_*"))
assert sorted(p.name[:2] for p in units) == [f"{i:02}" for i in range(19)]
links = 0
for path in [Path("README.md"), Path("維護指南.md"), *root.rglob("*.md")]:
    content = path.read_text()
    assert content.count("```") % 2 == 0, path
    assert content.count("**") % 2 == 0, path
    for ref in re.findall(r"\]\(([^)\n]+)\)", content):
        if ref.startswith("https://"):
            continue
        name, _, anchor = unquote(ref).partition("#")
        dest = path.parent / name if name else path
        assert dest.is_file(), (path, ref)
        if anchor:
            assert f'id="{anchor}"' in dest.read_text(), (path, ref)
        links += 1

projects = list(root.rglob("wrangler.jsonc"))
assert len(projects) == 66
for config in projects:
    project = config.parent
    settings = json.loads(config.read_text())
    assert "wrangler" in json.loads((project / "package.json").read_text())["devDependencies"]
    for script in [*project.glob("*.js"), *project.glob("public/*.js")]:
        subprocess.run(["node", "--check", script], check=True)
    db = sqlite3.connect(":memory:")
    for migration in sorted(project.glob("migrations/*.sql")):
        db.executescript(migration.read_text())
    if project.name == "code" and "d1_databases" in settings:
        products = db.execute("SELECT name,price FROM products ORDER BY id").fetchall()
        assert products == [("晨光", 350), ("暮色", 400)], project
    db.close()
print(f"{len(units)} 個單元，{links} 個內部連結，{len(projects)} 個專案檢查通過")
