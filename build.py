"""Inline css/style.css (minified) into every page for faster first paint.

Edit css/style.css as normal, then run:  python build.py
Each page keeps a <!--css-->...<!--/css--> block that this script rewrites.
"""
import re, glob

css = open("css/style.css", encoding="utf8").read()
css = css.replace("../assets/", "assets/")  # pages sit one level above css/
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
css = re.sub(r"\s+", " ", css)
css = re.sub(r"\s*([{};,>])\s*", r"\1", css)
css = re.sub(r":\s+", ":", css).replace(";}", "}").strip()

for page in glob.glob("*.html"):
    html = open(page, encoding="utf8").read()
    new = re.sub(r"<!--css-->.*?<!--/css-->", lambda m: "<!--css--><style>" + css + "</style><!--/css-->", html, flags=re.S)
    if new != html:
        open(page, "w", encoding="utf8").write(new)
        print("updated", page)
