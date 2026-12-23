# goelarushi.github.io

Personal research site. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Updating

Everything that changes often is in **`data.js`**:

- `updates`: news items and X / LinkedIn posts. Add one line per item with a date, a source (`news`, `x` or `linkedin`), the text, and the link.
- `publications`: one entry per paper. Set `selected: true` to show it in the default view.
- `xHandle`: your X handle, to show the X link.

The bio, research cards, experience and service sections are in `index.html`.
Replace `Arushi_CV.pdf` to update the CV and `images/photo.jpg` to change the portrait.

To preview, open `index.html` in a browser. To publish, commit and push to `master`.

`demo.html`, `imgs/`, `vis.json` and `jquery-1.8.3.min.js` belong to the captions visualisation demo and are independent of the main page.
