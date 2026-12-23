# TNM World Podcast source
script.txt is Episode 1's script (R: = Ray, D: = Dana). voice.py records the lines, music.py makes the theme, mix.py mixes, cover.py makes the cover, check.py transcribes the lines to catch mistakes. Add an episode to PODCAST in data/world.js.

video/ holds the SummerSlam video special. script.txt also carries the picture cues (`>full panel step` or `>studio panel step`). Run voice.py, music.py and mix.py (mix.py writes the timeline tl.json), photos.py for the portraits, then render.js draws hosts.js, panels.js and main.js frame by frame in Chrome and pipes them to ffmpeg. render.js serves the page from a folder named v/ holding index.html, the three .js files, tl.json, img/ and fonts/ (Anton, Barlow Condensed and Inter). A PODCAST entry with `video:1` plays podcast/<id>.mp4 with podcast/<id>_poster.webp.

ajpw-sas2-press-conference/ holds the All Japan tour press conference (Summer Action Series II, set August 14, 1991), built the same way as g1-press-conference/. cast.js adds the All Japan faces and outfits to the drawing kit in chars.js, data.js has the tour stops and matches, and the map outline geo.js is in the working copy only.
