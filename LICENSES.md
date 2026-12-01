# ATIL CIRCLE: licences and asset record

## Photography

The 13 supplied PNG files are the client's own photography and menu artwork. They are reproduced without modification. All rights remain with the client.

Originals live in `public/assets/originals/` with their exact supplied filenames and are set read-only. `image-manifest.json` records their dimensions and SHA-256 hashes. `npm run verify:images` fails if any output byte changes.

## Fonts

- **Cormorant Garamond** by Christian Thalmann, SIL Open Font License 1.1.
- **Manrope** by Mikhail Sharanda, SIL Open Font License 1.1.

The site self-hosts only the Latin subsets as WOFF2 files in `public/fonts/`. No runtime request is made to Google Fonts.

## Favicon

`public/favicon.svg` is a temporary typographic mark, not the official ATIL CIRCLE logo. Replace it with the official icon when supplied.
