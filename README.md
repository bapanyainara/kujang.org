# Kujang landing page

Static site for [kujang.org](https://kujang.org): the public home of Alli Nur Magribi's open-source macOS industrial automation suite.

Published with GitHub Pages from this repository (`main`, site root). The production domain is [kujang.org](https://kujang.org).

## Edit the WhatsApp number

The number lives in **one place**: `js/config.js` (`WA_NUMBER` and `WA_TEXT`). After changing it, run:

```bash
python3 sync-wa.py
```

so the `href` fallbacks in `index.html` stay in sync (the page also applies `config.js` at runtime).

## Brand

Logo, icons and palette come from the Kujang brand kit and Nara Pastel tokens. Primary accent is lavender `#6F58B8`.

## License

GNU General Public License v3.0. See [LICENSE](LICENSE).
