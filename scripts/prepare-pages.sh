#!/usr/bin/env bash
# Builds the GitHub Pages output folder (_site) from Astro's dist/.
# The site lives at /AboutMe/; the plain address redirects there.
set -euo pipefail

BASE="AboutMe"
rm -rf _site
mkdir -p "_site/$BASE"
cp -r dist/. "_site/$BASE/"

redirect() {
  # $1 = file to write
  cat > "$1" <<HTML
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Zakir Elahi</title>
    <meta http-equiv="refresh" content="0; url=/$BASE/" />
    <link rel="canonical" href="/$BASE/" />
    <script>location.replace("/$BASE/" + location.hash);</script>
  </head>
  <body>
    <p>Moved to <a href="/$BASE/">/$BASE/</a>.</p>
  </body>
</html>
HTML
}

# Plain address -> /AboutMe/
redirect _site/index.html
# Lowercase address -> /AboutMe/ (GitHub Pages paths are case-sensitive)
mkdir -p _site/aboutme
redirect _site/aboutme/index.html
# Site-wide "not found" page
cp "dist/404.html" _site/404.html
cp "dist/robots.txt" _site/robots.txt 2>/dev/null || true
