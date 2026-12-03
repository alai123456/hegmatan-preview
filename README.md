# Hegmatan Novin — static preview site

Multilingual static preview (Persian default, English, Arabic) built from the `/workspace/hegmatan-site/` content pack.

- Persian: `/`
- English: `/en/`
- Arabic: `/ar/`
- Products: `/shop/` and `/shop/<slug>/`

No external CDNs. Vazirmatn is self-hosted. The preview is `noindex`. Unconfirmed details are marked in the UI.

Regenerate after changing copy:

```bash
python3 /workspace/hegmatan-preview-site/_generator/generate.py --origin https://YOUR-PUBLIC-ORIGIN
```
