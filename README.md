# GitHub Dashboard Theme

This repository now includes a **GitHub-inspired dashboard theme** for the whole project preview.

## What was added

- `index.html` — dashboard layout (sidebar, header, metrics, activity table)
- `styles.css` — centralized theme tokens and component styling
- `script.js` — theme switcher (dark/light)

## Change theme for the repository preview

The app uses a `data-theme` attribute on `<body>` to apply one global theme across the full page.

### Default theme

In `index.html`, set the default repository theme here:

```html
<body data-theme="dark">
```

Use `dark` or `light`.

### Toggle theme at runtime

The toggle button runs JavaScript in `script.js`:

- if current theme is `dark`, it switches to `light`
- if current theme is `light`, it switches to `dark`

This updates the theme for the entire dashboard page.

## Theme tokens

All colors are controlled in `styles.css`:

- `body[data-theme='dark'] { ... }`
- `body[data-theme='light'] { ... }`

To customize the repository-wide look, edit these variables:

- `--bg`
- `--panel`
- `--panel-soft`
- `--text`
- `--muted`
- `--accent`
- `--border`
- `--ok`
- `--warn`

## Run locally

Open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 4173
```

Then visit:

```text
http://127.0.0.1:4173/index.html
```
