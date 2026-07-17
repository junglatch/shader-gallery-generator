# Shader Gallery Generator

An investigation into bridging GPU shader experiments and the web. Fragment
shaders are typically authored and viewed in isolated tools; this project asks
what it takes to make a folder of raw `.frag` files self-describing and
automatically browsable as a live gallery.

A Python build step reads each shader, extracts its metadata directly from the
source, and generates a single static page where every shader compiles and runs
live in WebGL.

**Live gallery:** https://shader-gallery-generator.vercel.app/

---

## How it works

Each `.frag` file carries its own metadata as structured comments:

```glsl
// name: Gradient Pulse
// description: A slow vertical gradient that breathes between two hues.
```

The generator (`generate.py`):

1. Reads every `.frag` file in `shaders/`
2. Extracts the name, description, and declared uniforms using regular expressions
3. Renders a Jinja2 HTML template, embedding each shader's source
4. Writes a self-contained gallery to `output/index.html`

The generated page handles WebGL compilation and animation in the browser, so
each tile is a live render.

## Design decisions

- **Shaders are self-describing.** Metadata lives in the shader file itself, so
  there is no separate manifest to keep in sync.
- **The build is a pure function.** Source folder in, static site out - nothing
  stateful, easy to deploy anywhere that serves static files.

## Running it locally

```bash
python -m venv venv
source venv/Scripts/activate   # Windows / Git Bash
pip install -r requirements.txt
python generate.py
```

The gallery is written to `output/index.html`.

## Stack

Python · Jinja2 · WebGL / GLSL

## Adding a shader [UPDATED]

Drop a new `.frag` file into `shaders/` with a `// name:` and `// description:`
comment, then re-run `python generate.py`. It appears in the gallery
automatically.

### I've added a textport and canvas to the webpage so adding a shader can now be done by pasting pure GLSL into the editor window, click 'compile' and see the result in the right-hand canvas. No cloning necessary