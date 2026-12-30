# Quilting for Community Recovery

Bilingual website (English and Spanish) for Quilting for Community Recovery, in which residents of western North Carolina tell their stories of Hurricane Helene through handmade fabric squares.

The site is plain HTML, CSS and JavaScript, with no build step. To see it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

| To change | Edit |
| --- | --- |
| Page text, workshops, quilt layouts, team, references | `js/text.js` (each entry is an English and Spanish pair) |
| Squares: titles, makers' words, translations, descriptions, motifs | `js/data.js` |
| Colors and layout | `css/style.css` |
| Virtual gallery | `js/room.js` |
| Image loading on weak connections | `js/images.js` (when a square's image file changes, raise `V` in `js/app.js`) |

Images: `img/lg` and `img/sq` hold each square at 1400 and 480 pixels, `img/sk` the sketches, and `img/ph` the workshop photographs and portraits.

Before adding an image, crop or blur names and faces in the file itself. Everything committed here stays in the repository's history.

Third-party files: three.js (MIT), Libre Franklin (SIL Open Font License), and county boundaries from the US Census Bureau through us-atlas.
