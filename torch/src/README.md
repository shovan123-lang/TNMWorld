# TNM Wrestling Torch: build

Weekly TV-first newsletter modelled on a 1991 PWTorch issue Sean supplied (layout and voice only; masthead, bylines and footer are our own).

- `prep.js FROM TO OUTDIR/` (with `load2.js`, which reads ../../data/*.js; edit its path) dumps the week's events, Observer reports and TV ratings as JSON for research.
- Content is hand-written HTML: `lead.html` (page 1 headline, news report, Top Stories box), `tv.html` (TV reports, in order), `houses.html` (house show report), `back.html` (column, Newswire, late news). `extras.py` holds the data boxes (top houses, TV ratings, Coming Up); `build.py` holds the issue number/date, the Top Ten matches and the box order.
- `python3 build.py` writes torch.html; `node render.js out.pdf` lays it out (the flow engine in template.html fills page 1's sidebar then three columns a page, splits paragraphs, never splits a `.keep` box, keeps headers with what follows, and floats a box past a gap) and prints the PDF. It logs the page count.
- Page images for the site: `pdftoppm -r 150`, then WebP, into ../pg/<id>_<n>.webp; add the issue to TORCH in data/world.js.
- Rules: only in-world storylines and business; nothing about the simulator. Nothing past the issue date (finishes of taped shows that haven't aired stay out). No box or table split across columns and no big blank gaps: rebalance by trimming or reordering boxes.
