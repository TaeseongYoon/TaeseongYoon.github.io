# Taeseong Yoon — Academic Homepage

Upload the following items to the root of `TaeseongYoon.github.io`:

```text
index.html
cv.html
cv.pdf
style.css
assets/
  KakaoTalk_20260701_191512705.jpg
```

The photo path in `index.html` is:

```html
<img src="assets/KakaoTalk_20260701_191512705.jpg" ...>
```

The filename and capitalization must match exactly on GitHub Pages. This package already includes the image in the correct location.

After uploading, wait briefly for GitHub Pages to rebuild and then hard-refresh the page (`Ctrl+F5`). The stylesheet URL has a version query to reduce stale-cache issues.

## Updating the CV

`cv.pdf` is generated from `cv.html`, so regenerate it whenever `cv.html` changes: open `cv.html` in Chrome,
press `Ctrl+P`, choose "Save as PDF" (A4, default margins, headers and footers off), and save it as `cv.pdf`.
The print stylesheet in `style.css` handles the layout.
