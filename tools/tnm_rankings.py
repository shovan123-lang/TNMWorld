"""TNM World Wrestling Report: promotion rankings from TNM's own files.

Reads, in each promotion folder under TNM7SE:
  CARD.PTS   singles      CARDT.PTS  tag teams     CARDS.PTS  trios
Each is a run of 7-line blocks: name, points, matches, wins, losses,
draws, (unknown). Tag and trios names carry their members, e.g.
"The Killer Bees (B. Brian Blair/Jim Brunzell)", "Big Van Vader and
Cactus Jack", "Robert Gibson, PN News and Tommy Rich",
"The Fabulous Freebirds (Michael Hayes/Jimmy Garvin) and Diamond Dallas Page".

Overall is worked out here: each wrestler's singles points plus the
points of every team and trio he's in, with the records added the same
way. CARDA.PTS (TNM's own overall file) stopped updating in most
circuits in 2026, so it isn't used.

Women are flagged from the master DATA\\WRESTLRS.DAT (field 79 = 1); the
site ranks them in their own division.

Only wrestlers on the promotion's roster are ranked (contract 1-99 or
200/300 in CIRCDB.DAT); a team or trio is ranked when all its members are.

Run once a week, at the clock advance that starts a new week (Sean,
2026-11-29), not at every daily advance:

  python tools/tnm_rankings.py "<TNM7SE folder>" --date 1991-07-28
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tnm_draw import (SITE_KEY, find, on_roster, promotions, read_circdb,  # noqa: E402
                      read_lines, to_num)

FILES = {"singles": "CARD.PTS", "tag": "CARDT.PTS", "trios": "CARDS.PTS"}


def read_pts(path):
    lines = [x for x in read_lines(path)]
    while lines and not lines[-1].strip():
        lines.pop()
    out = []
    for i in range(0, len(lines) - 6, 7):
        name = lines[i].strip()
        nums = [to_num(x) for x in lines[i + 1:i + 7]]
        if not name or any(n is None for n in nums[:5]):
            continue
        out.append({"name": name, "pts": int(nums[0]), "mt": int(nums[1]),
                    "w": int(nums[2]), "l": int(nums[3]), "d": int(nums[4])})
    return out


def split_and(s):
    parts = re.split(r",\s*|\s+and\s+|\s*&\s*", s.strip())
    return [p.strip() for p in parts if p.strip()]


def members_of(name):
    """(display name, [members]) for a tag or trios entry."""
    m = re.match(r"^(.*?)\s*\(([^)]*)\)\s*(?:and\s+(.*))?$", name)
    if m:
        team, inner, extra = m.group(1).strip(), m.group(2), m.group(3)
        mem = [x.strip() for x in inner.split("/") if x.strip()]
        if extra:
            mem += split_and(extra)
            team = f"{team} & {extra.strip()}"
        return team, mem
    mem = split_and(name)
    return " & ".join(mem), mem


def read_female(tnm_dir):
    data = find(tnm_dir, "DATA")
    path = find(data, "WRESTLRS.DAT") if data else None
    if not path:
        return set()
    lines = read_lines(path)
    count = int(to_num(lines[0]) or 0)
    out = set()
    for k in range(count):
        rec = lines[1 + 120 * k: 1 + 120 * (k + 1)]
        if len(rec) < 79:
            break
        if rec[78].strip() == "1":
            out.add(fkey(rec[0]))
    return out


def fkey(name):
    """Match a master name to a circuit name: the master database tags
    some women with their promotion ("Megumi Kudo FMW") and drops the
    accents the site uses ("La Diabolica")."""
    import unicodedata
    n = re.sub(r"\s+(FMW|AJW|JWP|LLPW)$", "", name.strip())
    n = unicodedata.normalize("NFKD", n)
    return "".join(c for c in n if not unicodedata.combining(c)).lower()


def build(tnm_dir, date, path):
    female = read_female(tnm_dir)
    result = {"asOf": date}
    for folder, p in promotions(tnm_dir):
        key = SITE_KEY.get(folder.upper())
        if not key:
            continue
        roster = read_circdb(find(p, "CIRCDB.DAT"))
        hired = {w["name"] for w in roster if on_roster(w["contract"])}
        promo, overall = {}, {}

        def credit(n, r):
            o = overall.setdefault(n, {"n": n, "pts": 0, "w": 0, "l": 0,
                                       "d": 0})
            for f in ("pts", "w", "l", "d"):
                o[f] += r[f]

        for cat, fname in FILES.items():
            fp = find(p, fname)
            rows = []
            for r in (read_pts(fp) if fp else []):
                if r["mt"] <= 0:
                    continue
                if cat == "singles":
                    if r["name"] not in hired:
                        continue
                    row = {"n": r["name"]}
                    mem = [r["name"]]
                else:
                    team, mem = members_of(r["name"])
                    if len(mem) < 2 or not all(x in hired for x in mem):
                        continue
                    row = {"n": team, "m": mem}
                row.update(pts=r["pts"], w=r["w"], l=r["l"], d=r["d"])
                if all(fkey(x) in female for x in mem):
                    row["f"] = 1
                rows.append(row)
                for x in mem:
                    credit(x, r)
            rows.sort(key=lambda r: (-r["pts"], -r["w"], r["n"]))
            if rows:
                promo[cat] = rows
        ov = sorted(overall.values(), key=lambda r: (-r["pts"], -r["w"],
                                                     r["n"]))
        for o in ov:
            if fkey(o["n"]) in female:
                o["f"] = 1
        if ov:
            promo = {"overall": ov, **promo}
        if promo:
            result[key] = promo
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write("/* TNM World Wrestling Report: promotion rankings.\n"
                "   Written by tools/tnm_rankings.py at the weekly clock "
                "advance. Don't edit by hand. */\n")
        f.write("const RANKINGS=" + json.dumps(
            result, ensure_ascii=False, separators=(",", ":")) + ";\n")
    for k, v in result.items():
        if k != "asOf":
            print(f"{k:5} " + "  ".join(
                f"{c} {len(v[c])}" for c in ("overall", *FILES) if c in v))
    print(f"Wrote {path}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    date = a[a.index("--date") + 1] if "--date" in a else ""
    out = a[a.index("--js") + 1] if "--js" in a else os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "..", "data",
        "rankings.js")
    build(a[0], date, out)
