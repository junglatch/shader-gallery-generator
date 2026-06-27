"""
Shader Gallery Generator 
Reads .frag files from the shaders/ folder, extracts metadata,
and produces a single atatic HTML gallery in output/
"""

import re
from pathlib import Path
from jinja2 import Environment, FileSystemLoader

# --- Configuration: where stuff lives ---#
SHADERS_DIR = Path("shaders")
OUTPUT_DIR = Path("output")
TEMPLATES_DIR = Path("templates")

INTRO_TEXT = (
    "An investigation into translating GPU shader experiments into a "
    "browsable web gallery. Each tile renders live in WebGl, generated "
    "automatically from the source .frag files."
)

def extract_metadata(source: str) -> dict:
    """Pull the name, description and uniforms out of one shader's source."""
    # Look for "// name: ..." and "// description: ..." comment lines.
    name_match = re.search(r"//\s*name:\s*(.+)", source)
    desc_match = re.search(r"//\s*description:\s*(.+)", source)

    #Find every uniform declaration, e.g. "uniform float u_time;"
    uniforms = re.findall(r"uniform\s+\w+\s+(\w+)\s*;", source)

    return {
        "name": name_match.group(1).strip() if name_match else "Untitled",
        "desription": desc_match.group(1).strip() if desc_match else "",
        "uniforms": uniforms,
    }


def load_shaders(folder: Path) -> list:
    """Read every .frag file in a folder into a list of shader dicts."""
    shaders = []
    for path in sorted(folder.glob("*.frag")):
        source = path.read_text(encoding="utf-8")
        data = extract_metadata(source)
        data["source"] = source
        data["filename"] = path.name
        shaders.append(data)
    return shaders

def render_gallery(shaders: list) -> str:
    """Fill the HTML template with the shader data and return the result."""
    env = Environment(loader=FileSystemLoader(TEMPLATES_DIR))
    template = env.get_template("gallery.html")
    return template.render(intro=INTRO_TEXT, shaders=shaders)

def main():
    shaders = load_shaders(SHADERS_DIR)
    print(f"Found {len(shaders)} shader(s):")
    for s in shaders:
        print(f"  - {s['name']} ({len(s['uniforms'])} uniforms)")

    html = render_gallery(shaders)

    OUTPUT_DIR.mkdir(exist_ok=True)
    output_path = OUTPUT_DIR / "index.html"
    output_path.write_text(html, encoding="utf-8")
    print(f"\nGallery written to {output_path}")

if __name__ == "__main__":
    main()