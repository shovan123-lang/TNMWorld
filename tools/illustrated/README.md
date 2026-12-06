# TNM Wrestling Illustrated generator

Built for the July 1991 issue. `build.py` lays out the 52 pages (and the poster) from the copy modules
in `<yyyymm>/c1.py`..`c5.py` and writes `illustrated/src/ILL_<yyyymm>.html`. `results.py` builds Results
From Everywhere from a JSON dump of the month's events (`E` entries, `/tmp/ill/july.json`).
`fit.js` sizes every `.flow` box's type to fill it and drops in a pull quote (`c5.PQ`) where copy runs short.
`render.js <html> <canvas.pdf> <shotdir>` renders with Playwright + system Chrome and reports underfilled or overflowing boxes.
Paths inside the scripts point at /tmp/ill/b; copy this folder there (with the month's copy modules) before running.
Then cut the PDFs with pypdf (print: odd [18,0,630,792], even [0,0,612,792]; screen and poster [18,9,612,783]).
