# Keshav Thapa Xetri

My portfolio. Black, white and glass, with ten of my projects. Seven of them start inside the page.

Live at https://my-portfolio-two-omega-p34vmzg3ie.vercel.app

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

`npm run build` makes the finished site in `dist`. The projects that run in the browser are added in this step, so use `npm run build && npm run preview` to try them.

## Change it

| To change | Edit |
| --- | --- |
| Text, projects, skills, contact details | `src/content.js` |
| Colours, glass and edges | `src/styles.css` |
| The portrait behind glass | `src/glass.js` |
| The light on the edges | `src/light.js` |
| CV | replace `public/Keshav-Thapa-Xetri-CV.pdf` |
| Site address used in link previews | `.env` |

## How the projects run

Nothing here is a recording. Each project's own code runs in the visitor's browser, and every visitor gets private example data.

| Project | How |
| --- | --- |
| Electronic Store | PHP 8.3 with SQLite, as WebAssembly. `live/store/run.js` plays the web server |
| Hospital management | Python 3.14 with Pyodide, drawn by xterm.js. `live/hospital/browser.py` connects the two |
| Flight booking | the original Java file, started by CheerpJ |
| SalesML | the finished pages, with every filter answer worked out beforehand. Uploading a file needs the full app |
| Sound Garage | plain JavaScript, copied as it is |

`api/activity.js` draws the activity picture on my GitHub profile.

## Credits

React, Vite, esbuild, Pyodide, Textual and xterm.js. PHP for the browser comes from [WordPress Playground](https://github.com/WordPress/wordpress-playground) (GPL 2.0 or later). [CheerpJ](https://cheerpj.com) runs under its free personal licence. The typefaces are Geologica and JetBrains Mono, under the Open Font License.
