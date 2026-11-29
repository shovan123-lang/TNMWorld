"""TNM World Wrestling Report: promotion rankings from TNM's own files.

Reads, in each promotion folder under TNM7SE:
  CARDA.PTS  overall      CARD.PTS  singles
  CARDT.PTS  tag teams    CARDS.PTS trios (six-man)
and writes data/rankings.js for the site's Rankings tab.

Women are flagged from the master WRESTLRS.DAT (field 79, male/female);
the site ranks them in their own division.

Run once a week, at the clock advance that starts a new week (Sean,
2026-11-29), not at every daily advance:

  python tools/tnm_rankings.py "<TNM7SE folder>" --date 1991-07-28
  python tools/tnm_rankings.py "<TNM7SE folder>" --probe   # check layouts

Only wrestlers on the promotion's roster are ranked (contract 1-99 or
200/300 in CIRCDB.DAT); a team or trio is ranked when all its members are.
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tnm_draw import (SITE_KEY, find, on_roster, promotions, read_circdb,  # noqa: E402
                      read_lines, to_num)

FILES = {"overall": "CARDA.PTS", "singles": "CARD.PTS",
         "tag": "CARDT.PTS", "trios": "CARDS.PTS"}
SIZE = {"overall": 1, "singles": 1, "tag": 2, "trios": 3}


def read_blocks(path):
    """Generic PTS reader: a run of name lines followed by number lines.

    CARD.PTS is known: 7-line blocks (name, points, matches, wins, losses,
    draws, unknown). The tag and trios files are read the same way, with
    one name line per member (and a team name if TNM writes one).
    Returns [{"names": [...], "nums": [...]}].
    """
    out, names, nums = [], [], []
    for raw in read_lines(path):
        x = raw.strip()
        if x == "":
            continue
        v = to_num(x)
        if v is None:
            if nums:
                out.append({"names": names, "nums": nums})
                names, nums = [], []
            names.append(x)
        else:
            nums.append(v)
    if names and nums:
        out.append({"names": names, "nums": nums})
    return out


def entry(block, size, hired, female):
    names, n = block["names"], block["nums"]
    members = names[-size:] if size > 1 else names[-1:]
    if len(members) < size or not all(m in hired for m in members):
        return None
    team = names[0] if len(names) > size else " & ".join(members)
    r = {"n": team if size > 1 else members[0], "pts": n[0]}
    if len(n) >= 5:
        r.update(w=n[2], l=n[3], d=n[4])
    if size > 1:
        r["m"] = members
    if all(female.get(m) for m in members):
        r["f"] = 1
    return r


def read_female(tnm_dir):
    data = find(tnm_dir, "DATA")
    path = find(data, "WRESTLRS.DAT") if data else None
    if not path:
        return {}
    lines = read_lines(path)
    count = int(to_num(lines[0]) or 0)
    out = {}
    for k in range(count):
        rec = lines[1 + 120 * k: 1 + 120 * (k + 1)]
        if len(rec) < 79:
            break
        flag = rec[78].strip().upper()
        out[rec[0].strip()] = flag not in ("", "0", "M", "N", "FALSE")
    return out


def build(tnm_dir, date, path, probe=False):
    female = read_female(tnm_dir)
    result = {"asOf": date}
    for folder, p in promotions(tnm_dir):
        key = SITE_KEY.get(folder.upper(), folder.lower())
        roster = read_circdb(find(p, "CIRCDB.DAT"))
        hired = {w["name"] for w in roster if on_roster(w["contract"])}
        promo = {}
        for cat, fname in FILES.items():
            fp = find(p, fname)
            if not fp:
                continue
            blocks = read_blocks(fp)
            if probe:
                shapes = sorted({(len(b["names"]), len(b["nums"]))
                                 for b in blocks})
                print(f"{folder:10} {fname:10} {len(blocks):4} blocks, "
                      f"(name lines, number lines): {shapes[:6]}")
                if blocks:
                    print("           first:", blocks[0])
                continue
            rows = [e for e in (entry(b, SIZE[cat], hired, female)
                                for b in blocks) if e]
            rows.sort(key=lambda r: -(r["pts"] or 0))
            if rows:
                promo[cat] = rows
        if promo:
            result[key] = promo
    if probe:
        return
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write("/* TNM World Wrestling Report: promotion rankings.\n"
                "   Written by tools/tnm_rankings.py at the weekly clock "
                "advance. Don't edit by hand. */\n")
        f.write("const RANKINGS=" + json.dumps(
            result, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(f"Wrote {path}: " + ", ".join(
        f"{k} " + "/".join(str(len(v[c])) for c in FILES if c in v)
        for k, v in result.items() if k != "asOf"))


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    date = a[a.index("--date") + 1] if "--date" in a else ""
    out = a[a.index("--js") + 1] if "--js" in a else os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "..", "data",
        "rankings.js")
    build(a[0], date, out, probe="--probe" in a)
