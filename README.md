# Freewill Engineering website

Plain HTML, CSS and JavaScript. No build step. Live at https://freewillengineering.github.io

## Files
- `index.html` Home, a short About page
- `design-services.html`, `product-development.html`, `prototyping.html`, `3d-printing.html` service pages
- `work.html` all projects
- `contact.html`
- `style.css` shared styles, `script.js` menu, quote forms and Work filter
- `images/` photos and logo, `fonts/` the Archivo font (open licence)

## Unfinished content
Anything with the class `wait` is hidden from visitors. To see it, add `?notes` to the address,
for example https://freewillengineering.github.io/index.html?notes

## Drawings
The illustrations on Home, Prototyping and Design Services are in `images/art/`. They are drawings, not photos of finished work.

## Add a photo
1. In `?notes` view, each empty picture space shows a file name, such as `images/farmbot-rover.jpg`.
2. Save your photo with exactly that name and upload it to `images/`. Keep it under about 300 KB and 1600 px wide.
3. Find that file name in the HTML and change `photo wait` to `photo` just above it, on every page that uses it.
   If a larger block around it also has `wait`, remove that too.

## Fill in a missing fact
Search the HTML files for `TO CONFIRM`. Replace the whole tag, from `<mark class="tc">` to `</mark>`, with the fact,
then remove `wait` from the element around it. For a catalogue price, also delete the `pub` text beside it.

## Add a project
Open `work.html` and follow the note above the project list.

## Add a Printable Catalogue item or price
Open `3d-printing.html`, find `Printable Catalogue`, and follow the note above the list.

## Change the logo
Upload `images/logo.svg`, then replace `images/logo.png` with `images/logo.svg` in every HTML file (header and footer).

## Move to a custom domain
Replace `https://freewillengineering.github.io/` in the `og:` tags of every page and in the data block at the top of `index.html`.

## After changing style.css or script.js
Raise the number in `style.css?v=2` and `script.js?v=2` in every HTML file, so returning visitors get the new version.
When replacing a photo, save it under a new file name for the same reason.
