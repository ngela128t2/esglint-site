# ESGlint current photography

The site now uses real photographs: `energy-transition-photo.webp`, `microsoft-photo.webp` and `global-supply-photo.webp`. Verified source pages, author credits, capture dates and licences are recorded in `photo-credits.json` and shown on `/pages/photo-credits` (English: `/en/pages/photo-credits`). The Microsoft photograph depicts Building 92 at the Redmond headquarters in 2016, not a datacenter or an emissions measurement site.

All three current files are resized and cropped to 1200×800 WebP. The Microsoft adaptation remains under CC BY-SA 4.0; preserve attribution and the licence link on reuse. Power County and PortMiami are marked as public-domain U.S. government works by Wikimedia Commons. These contextual photographs do not establish company-wide emissions or financial outcomes. Earlier Hazelwood and illustration assets are retained as source history and are no longer referenced by pages.

Normal builds copy the current source with `scripts/prepare-static.mjs`. If historical illustration/rewrite migration scripts are used, run `scripts/use-editorial-photos.mjs` afterward to restore current photos and captions.

## Earlier illustration assets (superseded; retained as source history)

Created with the built-in image_gen tool on 2026-12-25. These are conceptual AI-generated editorial illustrations, not photographs of real facilities or documentary evidence. Captions identify them accordingly. WebP files are project-local copies, compressed from the generated originals.

Prompt set:

- energy-transition.webp: Financial-newspaper editorial illustration of industrial capital investment and the energy transition; factory buildings, transmission infrastructure, solar arrays and wind turbines in a coherent landscape; fine ink linework, restrained screenprint texture, forest green, slate blue and copper on white; wide 3:2, no text, logos, numerical data, currency symbols, fake charts or watermarks.
- disclosure.webp: Financial-newspaper editorial still life of open annual-report sheets, transparent layers, a magnifying glass and an industrial silhouette; fine architectural ink lines, restrained screenprint grain, forest green, slate blue and copper on white; landscape 3:2, no readable text, numerical data, invented-value graphs, logos or watermarks.
- global-supply.webp: Financial-newspaper editorial illustration of an international port, containers, cargo ship and warehouses, with conceptual trade routes and distant city silhouettes; fine ink lines, restrained screenprint grain, forest green, slate blue and copper on white; landscape 3:2, no text, logos, flags, numbers or invented statistics.

The routes and silhouettes are conceptual, not geographic or quantitative reporting.
