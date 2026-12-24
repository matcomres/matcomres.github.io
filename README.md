# Matcom Research website

Static site for Matcom Research, served by GitHub Pages from the `main` branch. No build step.

## Editing content

Almost everything you will want to change is in [`assets/data.js`](assets/data.js): research areas, featured work, publications, news, teams, open roles, the GitHub link and the contact email.

Entries with `sample: true` are placeholders and show a dashed "Sample" tag on the site. Replace them with real content and remove the flag.

News cards get an artwork picked by position; set `art` and `hue` on a news entry to choose one.

To open a role for applications, set its `apply` link in `data.js`, or set the contact `email` and "Apply now" will email it. With neither, the role page says applications are not open yet. Delete a role from `roles` to close it.

Longer prose (hero text, mission, principles) is in the HTML pages themselves.

| File | Page |
| --- | --- |
| `index.html` | Home |
| `research.html` | Research areas |
| `publications.html` | Publication list with search and filters |
| `about.html` | Mission and principles |
| `careers.html` | List of open roles |
| `role.html` | One role, chosen by `?id=` |
| `assets/style.css` | All styling (colour tokens at the top) |
| `assets/site.js` | Header, footer, rendering, generative artwork |

## After changing anything in `assets/`

Raise the `?v=` number on the `assets/` links in every HTML page. Browsers keep these files for about 10 minutes, and a new page running with an old script can break.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
