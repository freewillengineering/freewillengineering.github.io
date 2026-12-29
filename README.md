# Freewill Engineering website

Plain HTML, CSS and JavaScript. No build step. Live at https://freewillengineering.github.io

## Files
- `index.html` Home
- `design-services.html`, `product-development.html`, `prototyping.html`, `3d-printing.html` service pages
- `work.html` all projects
- `contact.html`
- `style.css` shared styles, `script.js` menu, quote forms and Work filter
- `images/` photos and logo, `fonts/` the Archivo font (open licence)

## Add a photo
Each empty picture space shows a file name, such as `images/home-main.jpg`.
Save your photo with exactly that name (lower case, `.jpg`) and upload it to `images/`.
It appears everywhere that name is used. Keep photos under about 300 KB and 1600 px wide.

## Fill in a missing fact
Search the HTML files for `TO CONFIRM`. Replace the whole tag, from `<mark class="tc">` to `</mark>`, with the fact.

## Add a project
Open `work.html` and follow the note above the project list.

## Add a Printable Catalogue item or price
Open `3d-printing.html`, find `Printable Catalogue`, and follow the note above the list.

## Change the logo
Upload `images/logo.svg`, then replace `images/logo.png` with `images/logo.svg` in every HTML file (header and footer).

## Move to a custom domain
Replace `https://freewillengineering.github.io/` in the `og:` tags of every page and in the data block at the top of `index.html`.
