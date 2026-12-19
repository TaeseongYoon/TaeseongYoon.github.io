# Taeseong Yoon

Static academic homepage for [taeseongyoon.github.io](https://taeseongyoon.github.io/). No dependencies or build step.

## Preview and deployment

Open `index.html` locally. For GitHub Pages, put the files from this directory at the root of the existing repository. Keep the entire `assets/` directory and its filenames intact.

- `index.html` contains the profile, news, publications, research, talks and background.
- `cv.html` and `cv.pdf` provide the web and printable CV.
- `style.css` contains the responsive and A4 print layouts.
- `assets/` contains the portrait, mark, decorative illustrations and navigation script.

## Maintenance

Keep each paper’s `id` stable so existing links still work. Update the matching publication in `cv.html` and check the starting numbers of the following ordered lists. Publication summaries and earlier news use the native HTML details element.

To refresh the PDF, open `cv.html` in Chrome and print to PDF at 100% scale on A4 with default margins. Turn off browser headers and footers. Save the result as `cv.pdf` in this directory.

After editing the shared stylesheet, change the version in its URL in both HTML files.

The publication venue, its links and its inline citation share a color with the corresponding research direction. Add data-topic="uq" or data-topic="systems" to the article when including a new paper. The palette is defined at the top of the stylesheet.

The two uncertainty SVGs use explicit dimensions for desktop and mobile. The matching PNG files are fallbacks for failed image loads. If the artwork changes, export the PNGs again at twice the SVG dimensions and refresh the asset version in index.html.
