# be092290-design.github.io

Personal portfolio site, live at **https://be092290-design.github.io/**.

A static site: plain HTML, CSS and JavaScript, published with GitHub Pages from the `main` branch (root folder). No build step.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure, all styling, and the script that renders the page from the content object |
| `content.js` | Every piece of text on the site: page title, about, projects, skills, contact, footer |
| `photo.jpg` | Portrait shown in the hero |
| `nasheed.mp3` | Audio played by the nasheed button |
| `fonts/` | Self-hosted Inter, Cairo and Aref Ruqaa |

## Editing the text

All wording lives in `content.js`. Change the strings between the quotes, keep the braces and commas, then commit to `main`. The Pages build takes a minute or so, and then the site updates.

Leaving a string empty removes that section from the page.

## Deploying

Every push to `main` runs the `pages build and deployment` workflow and republishes the site. The run and its logs are in the Actions tab.
