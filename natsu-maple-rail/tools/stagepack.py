"""Bundle runnable project sources, local 3D assets and the npm lockfile."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import sys

SOURCES = [
    "src", "tools", "tests", "public/print", "public/mori", "index.html", "public/aoba.svg",
    "README.md", "ROADMAP.md", "ACCEPTANCE.md", "public/album", "public/report.html", "PERFORMANCE.md", "measurements.csv",
    "tsconfig.json", "package.json", "package-lock.json",
]
GENERATED = {"tools/probe/" + name + ".mjs" for name in ("ten", "v3", "v4", "mix","v40","v41","mix41","july","exposure","v410","mix410","compat","v5","mix5","old")}


def package(folder, out, edition):
    root = Path(folder)
    with ZipFile(out, "w", ZIP_DEFLATED, compresslevel=4) as archive:
        for name in SOURCES:
            source = root / name
            if not source.exists():
                raise FileNotFoundError(source)
            for path in sorted(source.rglob("*")) if source.is_dir() else [source]:
                rel = path.relative_to(root)
                if not path.is_file() or {"__pycache__", "node_modules"} & set(rel.parts):
                    continue
                if rel.as_posix() in GENERATED or rel.as_posix().startswith("tools/probe/results/"):
                    continue
                if rel.as_posix().startswith("public/album/") and (not path.stem.startswith("sea") or path.suffix==".png"):
                    continue
                if path.suffix not in (".log", ".pyc"):
                    archive.write(path, rel)
                    if len(rel.parts) == 1 and path.suffix in (".md", ".csv"):
                        archive.write(path, Path("public") / rel)
    print(out, edition, Path(out).stat().st_size)


if __name__ == "__main__":
    package(*sys.argv[1:])
