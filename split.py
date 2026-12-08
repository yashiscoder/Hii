import re, sys
from pathlib import Path

src = Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
html = src.read_bytes().decode("utf-8-sig")

style = re.search(r"<style>(.*?)</style>", html, re.S)
script = re.search(r"<script>((?:(?!</script>).)*?const CONFIG\b.*?)</script>", html, re.S)
if not style or not script:
    sys.exit("Could not find the <style> block or main <script>. Nothing was changed.")

# Replace from the end first so earlier positions stay valid
page = html
for match, tag in sorted(
    [(style, '<link rel="stylesheet" href="style.css" />'),
     (script, '<script src="script.js"></script>')],
    key=lambda x: x[0].start(), reverse=True):
    page = page[:match.start()] + tag + page[match.end():]

out = src.resolve().parent / "split"
out.mkdir(exist_ok=True)
for name, text in [("index.html", page), ("style.css", style[1]), ("script.js", script[1])]:
    (out / name).write_bytes(text.encode("utf-8"))
print("Done. Files are in", out)