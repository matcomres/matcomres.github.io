# Matcom website

Static site for Matcom, including Matcom Research and Matcom Finance, served by GitHub Pages from the `main` branch. No build step.

## Editing content

Almost everything you will want to change is in [`assets/data.js`](assets/data.js): research areas, featured work, publications, datasets, news, teams, open roles, the GitHub link and the contact email.

Entries with `sample: true` are placeholders and show a dashed "Sample" tag on the site. Replace them with real content and remove the flag.

News cards get an artwork picked by position; set `art` and `hue` on a news entry to choose one.

To publish a dataset, add an entry to `datasets` in `data.js` with its `download` and `paper` links. Put files under 100 MB in a `downloads/` folder, and host larger ones elsewhere, such as Zenodo or a GitHub release.

Every role has an "Apply now" button that opens its form in `apply.html`. This site has no server, so forms need somewhere to go: create a form with a service that accepts file uploads, and set its URL as `applicationEndpoint` in `data.js`. A role then accepts applications once its `sample: true` flag is removed. To use a form hosted elsewhere, set the role's `apply` link instead. Delete a role from `roles` to close it.

Longer prose (hero text, mission, principles) is in the HTML pages themselves.

| File | Page |
| --- | --- |
| `index.html` | Home |
| `research.html` | Research areas |
| `finance.html` | Matcom Finance |
| `publications.html` | Publication list with search and filters |
| `datasets.html` | Datasets to download, with paper links |
| `collaborate.html` | Research interests and collaboration contact |
| `about.html` | Mission and principles |
| `careers.html` | List of open roles |
| `role.html` | One role, chosen by `?id=` |
| `apply.html` | Application form for one role, chosen by `?id=` |
| `assets/style.css` | All styling (colour tokens at the top) |
| `assets/site.js` | Header, footer, rendering, generative artwork |

## After changing anything in `assets/`

Raise the `?v=` number on the `assets/` links in every HTML page. Browsers keep these files for about 10 minutes, and a new page running with an old script can break.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
