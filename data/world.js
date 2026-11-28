/* TNM World Wrestling Report: world-wide data (world date, ticker, talent exchange, arrivals, departures). */

const WORLD_DATE = "1991-07-24";   // move this forward as the world advances

const SHARED = [["Bruise Brothers (Ron & Don Harris)", "WCW", "TWA", "Working both for now. WCW Dark Circle. Lost to Landell & Armstrong at Super Summer Sizzler '91."], ["Billy Joe Travis", "TWA", "AJPW", "On the AJPW Summer Action Series (7/5–7/27). Out of the TWA for July."], ["Bam Bam Bigelow", "TWA", "NJPW", "TWA main eventer. Signed with NJPW 7/4 and on the Summer Crush tour through 7/30. Back for TWA 8/2."], ["Rick Rude", "WCW", "AJPW", "Works both. AJPW 7/1, 7/5, 7/9, 7/11 so far. Flew back for Richmond 7/7. Greenville 7/13 and the Bash 7/14 next."], ["Abdullah the Butcher", "WCW", "AJPW", "AJPW 7/1, 7/3, 7/5, 7/9, 7/11. ⚠ Conflict: worked WCW Columbus 7/8 and AJPW Kanazawa 7/9. Pulled from the Bash."], ["Stan Hansen", "USWA", "AJPW", "Shuttles between them. Missed AJPW Niigata 7/7 while in USWA."], ["Dan Spivey", "USWA", "AJPW", "Same shuttle as Hansen. Both join Ellering's USWA stable 7/27."], ["Toshiaki Kawada", "AJPW", "USWA", "USWA deal over: wanted to re-sign, but All Japan asked for him back full-time. Turned down Ellering."], ["Eddie Guerrero", "CMLL", "USWA", "4–0 in CMLL. Not on the USWA July plan after 7/3."], ["El Hijo Del Santo", "CMLL", "USWA", "On both rosters."], ["Jushin Liger", "WCW", "NJPW", "Guest in CMLL Acapulco 7/17, so he misses NJPW Fukuoka 7/18. IWGP Junior Champion. ⚠ Worked NJPW 7/5 and 7/6 while booked in WCW Philly and Atlanta. Sumo Hall title defense vs. El Samurai (replacing the injured Pegasus Kid) depends on WCW dates."], ["Brian Pillman", "WCW", "NJPW", "⚠ Worked NJPW 7/4 and 7/6 around WCW Philly 7/5. Kept off NJPW while he has U.S. dates."], ["Mike Rotunda (IRS)", "WWF", "NJPW", "CMLL Acapulco 7/17 vs. Atlantis. ⚠ IRS in the WWF. Worked NJPW Osaka 7/6, the same night as WWF Anaheim."], ["Owen Hart (Blue Blazer)", "WWF", "NJPW", "CMLL Acapulco 7/17 as the Blazer, then WWF Richfield 7/18. ⚠ Blue Blazer in NJPW 7/4, 7/5, 7/10 around WWF Calgary 7/8 and Edmonton 7/9."], ["Sting", "WCW", "Gave notice to WCW 7/18. Going to NJPW full-time at New Japan's request: G1 Climax in August as the top babyface foreigner, building to Wrestle Kingdom (January 4, 1992, Tokyo Dome). WCW agreed. Last WCW date To establish.", "Listed in NJPW as \"Sting 1992.\" No NJPW dates."], ["El Gigante", "WCW", "NJPW", "NJPW 7/4 and 7/5, WCW Atlanta 7/6. Tight but doable."], ["Great Muta", "WCW", "NJPW", "Same man as Keiji Mutoh (one Talent File). Never booked in both at once: in Japan for New Japan 7/29–8/11 (Morioka, Sumo Hall, G1), off WCW from 7/26. Last WCW date before the trip: San Bernardino 7/25."], ["Big Van Vader", "WCW", "NJPW", "On the NJPW roster. No NJPW dates booked."], ["Masanobu Fuchi", "AJPW", "(NJPW, released)", "Worked NJPW 7/4 and 7/5, then released. AJPW only."], ["Toshiyo Yamada", "CMLL", "Joshi", "Touring CMLL. 2–0, beat Ultimo Dragón and La Diabólica."], ["Black Magic", "CMLL", "ASW", "Foreign rudo in CMLL. Unused by ASW so far; keep him off July ASW Wednesdays."], ["The Lightning Kid", "CMLL", "Power Pro", "CMLL debut 7/12. Power Pro's Power Hour is 7/28."], ["Kevin Sullivan", "FMW", "CMLL?", "Walked out of WCW 7/8 and signed with FMW (50 cards). Debuted on the Summer tour in Sagamihara 7/19: tombstoned Yukihide Ueno and Ricky Fuji, then shook Mr. Pogo's hand. Still talking to CMLL about Gran Prix dates; check before booking him past July."]];

// Arrivals Board (World → Arrivals), April 1991 to January 1992. [date, where, wrestler, kind, notes, 1 if on a roster in this world, export file if one is built].
// kind: "debut" (career debut: build an export), "arrival" (new promotion: hire or move the export), "gimmick" (new gimmick or return: update the export).
// In-world arrivals come from each promotion's own `arrivals` list, if it has one.
const ARRIVALS = [["4/16/91", "WWF", "Beverly Brothers (Beau & Blake)", "gimmick", "Tryout as the Destruction Crew at a Challenge taping in Cedar Rapids. Repackaged as the Beverlys in May. In this world they're on the WWF roster.", 1, ""], ["April '91", "NJPW", "Osamu Nishimura", "debut", "Career debut out of the NJPW dojo.", 0, ""], ["5/5/91", "FMW", "Eiji Ezaki", "debut", "FMW debut out of the FMW dojo. Future Hayabusa.", 1, "FMW 1991.tnm"], ["5/13/91", "WCW", "Steve Austin", "arrival", "WCW debut vs. Chuck Coates, Fayetteville. In this world he stayed with the USWA.", 1, ""], ["5/19/91", "WCW", "Oz (Kevin Nash)", "gimmick", "Gimmick debut at SuperBrawl, with the Great Wizard. In this world he's on the WCW roster as Ozz.", 1, ""], ["5/19/91", "WCW", "Johnny B. Badd", "arrival", "TV debut at SuperBrawl. In this world he's on USWA's Power Pro roster.", 1, ""], ["5/28/91", "WWF", "Sid Justice", "arrival", "Untelevised debut at a Superstars taping in Tucson. Vignettes from June. In this world he's in the WWF with Harvey Wippleman.", 1, ""], ["6/18/91", "WWF", "Mike Stone (Michael Modest)", "arrival", "WWF TV taping as Mike Stone, in his first year. In this world he's on USWA's Power Pro roster.", 1, ""], ["6/22/91", "FMW", "Masashi Honda", "debut", "FMW debut vs. Akihito Ichihara. Future Mr. Gannosuke.", 1, "FMW 1991.tnm"], ["8/1/91", "Shoot", "Mitsuya Nagai", "debut", "RINGS debut vs. Herman Renting.", 0, ""], ["8/4/91", "Joshi", "Mizuki Endo", "debut", "LLPW debut.", 0, ""], ["9/5/91", "WCW", "Bill Kazmaier", "arrival", "Arrival. \"World's Strongest Man.\"", 0, "Bill Kazmaier.tnm"], ["9/9/91", "WWF", "Scott Taylor", "debut", "Career debut. In this world he's already in the USWA.", 1, ""], ["Sept '91", "WCW", "Van Hammer", "debut", "Career debut. Heavy-metal rocker.", 0, ""], ["9/20/91", "Japan", "Masayoshi Motegi", "debut", "Career debut. W*ING junior.", 0, ""], ["10/4/91", "Joshi", "Kumiko Maekawa", "debut", "AJW debut. Karate background.", 0, ""], ["10/4/91", "Joshi", "Chikako Shiratori", "debut", "AJW debut.", 0, ""], ["10/21/91", "WWF", "Chris Chavis (Tatanka)", "arrival", "Vignettes first. TV in Feb '92. Also on USWA's Power Pro roster.", 1, ""], ["11/5/91", "WCW", "Marcus Alexander Bagwell", "arrival", "Young babyface. Also on USWA's Power Pro roster.", 1, ""], ["11/10/91", "Indies", "Rick Michaels", "debut", "Georgia.", 0, ""], ["11/10/91", "Indies", "Stevie Richards", "debut", "Philadelphia (date disputed).", 0, ""], ["11/11/91", "WWF", "Chris Walker", "arrival", "Jumps from GWF.", 0, ""], ["11/18/91", "CMLL", "Rey Bucanero Jr.", "debut", "Age 17, nephew of Pirata Morgan.", 0, "Rey Bucanero Jr 1991.tnm"], ["11/20/91", "Indies", "Glenn Gilbertti", "debut", "Career debut. Worked a Power Pro card in this world but isn't on the roster now.", 0, ""], ["Late '91", "WWF", "Repo Man", "gimmick", "Gimmick debut for Barry Darsow, after his last match as Demolition Smash (8/24). In this world he's still Smash in Demolition.", 1, ""], ["12/1/91", "WWF", "Owen Hart", "gimmick", "Return to the WWF. In this world he's already in the WWF, and works NJPW and CMLL too.", 1, ""], ["12/2/91", "WWF", "Brian Lee", "arrival", "Arrival.", 0, ""], ["12/7/91", "Shoot", "Volk Han", "debut", "RINGS debut vs. Akira Maeda.", 0, ""], ["12/7/91", "Shoot", "Hans Nijman", "debut", "RINGS, karate bout.", 0, ""], ["12/22/91", "Shoot", "Hiromitsu Kanehara", "debut", "UWF-i, vs. Masakazu Maeda.", 0, ""], ["12/22/91", "Shoot", "Masakazu Maeda", "debut", "UWF-i.", 0, ""], ["1991", "Indies", "Little Guido", "debut", "NJ. Shoot-style base.", 0, ""], ["1991", "Europe", "Alex Wright", "debut", "CWA, age 16. Son of Steve Wright.", 0, ""], ["1991", "Joshi", "Rie Tamada", "debut", "AJW class of '91.", 0, ""], ["1/11/92", "Joshi", "Michiko Omukai", "debut", "AJW. Delayed by injury.", 0, ""]];

// Departures Board (World → Departures). Retirements first (so exports can be retired), then deaths (for tribute shows), then other exits.
// RETIREMENTS: [date, where, wrestler, "Retired" or "Stepped away", notes, 1 if on a roster in this world]. July–December 1991.
const RETIREMENTS = [["Aug '91", "WCW", "Nikita Koloff", "Stepped away", "Left WCW to run his gym in Concord, NC. In this world he's WCW World Champion and has called it his last ride.", 1], ["8/26/91", "WWF", "Mr. Perfect", "Stepped away", "Back injury after losing the IC Title to Bret Hart at SummerSlam. Out of the ring for over a year; a Superstars commentator from November. In this world he's still IC Champion.", 1], ["12/6/91", "AJPW", "Dynamite Kid", "Retired", "Last night of the Real World Tag League at Budokan, announced that day. He and Johnny Smith beat Johnny Ace & Sunny Beach. In this world he's still a British Bulldog in All Japan.", 1], ["12/22/91", "Joshi", "Itsuki Yamazaki", "Retired", "Jumping Bomb Angel. Left JWP over its money troubles and to marry.", 0]];
// RETIRED_1991: retired in 1991, month not found. [where, wrestler, notes, on a roster]. RETIRED_1991_OTHERS: names only.
const RETIRED_1991 = [["PPW", "Rocky Johnson", "Retired from the ring and went on to train his son Dwayne. In this world he's head trainer at the USWA Wrestling Academy and still wrestles.", 1], ["PPW", "Ron Bass", "Retired from regular competition after a run of injuries. In this world he's an Academy trainer who still wrestles.", 1], ["PPW", "Buzz Sawyer", "Left WCW after a few California dates and worked the independents until his death (2/7/92). In this world he's an Academy trainer who still wrestles.", 1], ["WCW", "Harley Race", "Retired from the ring and stayed on as a manager. His last match was on the AWA's final TV taping. He's in the WCW and NJPW files here.", 1], ["UK", "Mark Rocco", "A heart condition ended his career; last match in January. He's in OldSchoolBrits.EXP.tnm.", 0], ["Memphis", "Tojo Yamamoto", "Retired in failing health. Died 2/19/92.", 0]];
const RETIRED_1991_OTHERS = ["Angelo Poffo", "Smith Hart", "Trudy Adams", "S. D. Jones", "Bugsy McGraw", "Bobby Jaggers", "Cody Michaels", "Dennis Stamp", "Donna Christanello", "Lady Blossom", "Joyce Grable", "Mike George", "Hirofumi Miura"];
// DEATHS: [date, name, notes, on a roster]. July–December 1991. DEATHS_NEXT: early 1992, so tributes can be planned ahead.
const DEATHS = [["7/6/91", "Mr. Moto", "Japanese-American heel of the 1950s and '60s.", 0], ["8/15/91", "Tank Morgan", "", 0], ["8/25/91", "Vivian Vachon", "Of the Vachon family, sister of Mad Dog and the Butcher. Former AWA Women's Champion.", 0], ["8/27/91", "Martín Karadagian", "Argentina's biggest wrestling star; created Titanes en el Ring.", 0], ["9/12/91", "Chris Von Erich", "Youngest of the Von Erich brothers, 21. Last match 3/31/91 for the WCWA. A Dallas tribute fits the USWA.", 0], ["9/30/91", "King Levinsky", "Heavyweight boxer who also wrestled.", 0], ["10/27/91", "Rocky Hata", "Japanese wrestler, 43.", 0], ["10/31/91", "Gene Anderson", "Minnesota Wrecking Crew with Ole; later a manager. Arn Anderson's on-screen uncle.", 0], ["11/9/91", "Abe Yourist", "Russian-born, b. 1909.", 0], ["11/10/91", "Dick the Bruiser", "Brawler, and owner and star of the WWA in Indianapolis.", 0], ["11/12/91", "Ripper Collins", "Loudmouth heel, a star in Hawaii.", 0], ["11/20/91", "Frank Sexton", "Boston AWA world champion in the 1940s.", 0], ["12/25/91", "Wilbur Snyder", "Dick the Bruiser's partner in the ring and in the Indianapolis office. Died six weeks after him.", 0]];
const DEATHS_NEXT = [["2/7/92", "Buzz Sawyer", "Died at 32. On Power Pro's roster in this world (Academy trainer).", 1], ["2/19/92", "Tojo Yamamoto", "Tennessee heel since the 1950s.", 0]];
// DEPARTURES: other real-world exits July–December 1991 (firings, walkouts, jumps). [date, where, wrestler, notes].
// In-world departures come from each promotion's own `departures` list, not from here.
const DEPARTURES = [["July 1991", "USWA", "Moondog Cujo", "Contract ran out and he didn't renew. Last of the three Moondogs to go: Rex and Spot carry on as a team with Honky Tonk Man. Exact last date To establish."], ["7/1/91", "WCW", "Ric Flair", "Fired as World Champion over a contract dispute with Jim Herd. Took the Big Gold Belt and went to the WWF. In this world he quit and signed with the USWA."], ["8/24/91", "WWF", "Smash (Barry Darsow)", "Last match as Demolition Smash, a loss to Davey Boy Smith. Repackaged as Repo Man later in the year. In this world he's still in Demolition."], ["Aug '91", "WCW", "Junkyard Dog", "Left WCW for the independents, two months after losing the Six-Man Tag titles. In this world he's still on the WCW roster."], ["8/26/91", "WWF", "The Ultimate Warrior", "Fired after the SummerSlam main event over a pay dispute. Held to his contract and sat out. In this world he's out with a neck injury from WrestleFest 7/14."], ["Oct '91", "WWF", "André the Giant", "Last WWF appearances, on crutches, during the UK tour in September and October. In this world he's in the USWA with Paul Ellering."], ["Oct '91", "WWF", "Paul Roma", "Left after Power & Glory split following SummerSlam. Resurfaced as a WCW Horseman in 1993. In this world Power & Glory are still a team."], ["Oct '91", "WWF", "Ricky Steamboat", "Gave notice, then walked out of the Fort Wayne TV taping when asked to lose to the Undertaker and IRS. Pulled from Survivor Series. In this world he's out with a torn right ACL (7/5)."], ["Late '91", "Mexico", "El Hijo del Santo", "Left the Tijuana WWA and vacated its Welterweight Title. Kept working the UWA. In this world he's with CMLL and the USWA."]];

// Women on any roster. Promotion pages list them in their own section. Add new women here when they join a roster.
/* Wrestlers outside CMLL who wrestle under a mask right now (the roster pages show a mask icon beside the name).
   CMLL's come from the Apuestas tab (data/apuestas.js, status "Masked"), so a mask lost there drops the icon on its own.
   July 1991, from the real record. Not listed while To establish: The Blue Blazer, Pegasus Kid. */
// One person, more than one name: the gimmick (key) shares the Talent File of the main name (value).
// His cards, roster spots, earnings, draw and titles under either name all count on the one file.
const SAME_PERSON = {"Great Muta": "Keiji Mutoh"};
const MASKED = new Set(["The Zebra Kid", "El Samurai", "Mil Mascaras", "Dos Caras", "The Masked Avenger", "Nightmare Danny Davis", "Nightmare Ken Wayne", "Kato", "Kendo Nagasaki", "Leatherface", "The Gladiator"]);
const WOMEN = new Set(["Miss Elizabeth", "Missy Hyatt", "Alexandra York", "La Diabólica", "Lola González", "Pantera Sureña", "Toshiyo Yamada", "Megumi Kudo", "Combat Toyoda", "Svetlana Goundarenko", "Debbie Combs", "Reggie Bennett", "Debbie Malenko", "Eriko Tsuchiya", "Yoshika Maedomari", "Keiko Iwami", "Kumiko Matsuda", "Yuki Morimatsu", "Rie Nakamura", "Yukie Nabeno"]);

// Tag teams and stables as they're written on cards -> roster names. The Talent File credits each member.
const TEAMS = {"Ghetto Blasters": ["Booker T", "Stevie Ray"], "The Cartel": ["Scotty Flamingo", "Makhan Singh"], "Walker & Simpson": ["Chris Walker", "Steve Simpson"], "Young Pistols": ["Steve Armstrong", "Tracy Smothers"], "Bruise Brothers": ["Don Harris", "Ron Harris"], "Killer Bees": ["B. Brian Blair", "Jim Brunzell"], "Fabulous Freebirds": ["Michael Hayes", "Jimmy Garvin"], "Freebirds": ["Michael Hayes", "Jimmy Garvin"], "York Foundation": ["Terry Taylor", "Richard Morton"], "Rock 'n' Roll Express": ["Robert Gibson", "Richard Morton"], "Can-Am Express": ["Doug Furnas", "Dan Kroffat"], "British Bulldogs": ["Davey Boy Smith", "Dynamite Kid"], "Fantastics": ["Bobby Fulton", "Tommy Rogers"], "Miracle Violence Connection": ["Steve Williams", "Terry Gordy"], "Miracle Violence": ["Steve Williams", "Terry Gordy"], "MVC": ["Steve Williams", "Terry Gordy"], "Malenkos": ["Dean Malenko", "Joe Malenko"], "Los Brazos": ["Brazo De Oro", "Brazo De Plata", "El Brazo"], "Los Infernales": ["Satánico", "MS-1"], "Orient Express": ["Kato", "Tanaka"], "Power & Glory": ["Hercules", "Paul Roma"], "Rockers": ["Shawn Michaels", "Marty Jannetty"], "The Rockers": ["Shawn Michaels", "Marty Jannetty"], "Money Inc.": ["Ted DiBiase", "Irwin R. Schyster"], "Nasty Boys": ["Brian Knobbs", "Jerry Sags"], "Bushwhackers": ["Bushwhacker Butch", "Bushwhacker Luke"], "Beverly Brothers": ["Beau Beverly", "Blake Beverly"], "High Energy": ["Owen Hart", "Koko B. Ware"], "Legion of Doom": ["Road Warrior Hawk", "Road Warrior Animal"], "LOD": ["Road Warrior Hawk", "Road Warrior Animal"], "Demolition": ["Ax", "Smash"], "The Samoans": ["Samu", "Kokina"], "Samoans": ["Samu", "Kokina"], "Nightmares": ["Nightmare Danny Davis", "Nightmare Ken Wayne"], "The Nightmares": ["Nightmare Danny Davis", "Nightmare Ken Wayne"], "Moondogs": ["Moondog Spot", "Moondog Rex"], "Calculated Force": ["Scott Steiner", "Tully Blanchard"], "Memphis Mafia": ["Dirty White Boy", "Rex King"], "IRS": ["Irwin R. Schyster"], "DWB": ["Dirty White Boy"], "Sid": ["Sid Justice"], "Steiner Brothers": ["Rick Steiner", "Scott Steiner"], "Von Erich Brothers": ["Kerry Von Erich", "Kevin Von Erich"], "Dirty White Boys": ["Dirty White Boy"], "New Kids": ["Brian Christopher", "Tony Williams"], "Los Intocables": ["Jaque Mate", "Masakre", "Pierroth Jr"], "Intocables": ["Jaque Mate", "Masakre", "Pierroth Jr"], "Los Guerreros": ["Chavo Guerrero", "Eddie Guerrero", "Fuerza Guerrera"], "Hermanos Dinamita": ["Cien Caras", "Máscara Año 2000", "Universo 2000"], "Los Hermanos Dinamita": ["Cien Caras", "Máscara Año 2000", "Universo 2000"], "Super Generation": ["Mitsuharu Misawa", "Kenta Kobashi"], "Bulldogs": ["Davey Boy Smith", "Dynamite Kid"], "Islanders": ["Haku", "Tama"], "Texas Bunch": ["Eric Embry"], "DDP": ["Diamond Dallas Page"], "OMG": ["One Man Gang"], "Warrior": ["The Ultimate Warrior"]};

// Named enhancement talent who work the cards but aren't on any roster: [name, promotion, note]. Each gets a Talent File.
// (People who left a promotion, and anyone on a pay scale, get one automatically from P[k].departures and CONTRACTS.)
const TALENT_EXTRA = [["Johnny Rich", "uswa", "Enhancement talent, $15 a TV appearance"], ["Jan Vang", "uswa", "Enhancement talent, $15 a TV appearance"], ["Jody Burt", "uswa", "Enhancement talent, $15 a TV appearance"], ["Jos LeDuc", "uswa", "Enhancement talent, $15 a TV appearance"], ["Les Thornton", "uswa", "Enhancement talent"], ["Lino Ingram", "uswa", "Enhancement talent"], ["Dana McKinney", "wcw", "Enhancement talent"], ["Duke Myers", "wcw", "Enhancement talent"], ["Eli the Eliminator", "wcw", "Enhancement talent"], ["Duane Gill", "wcw", "Enhancement talent"], ["Dong Phillips", "wwf", "Enhancement talent"], ["Elisha McGuire", "wwf", "Enhancement talent"], ["Lindsay Snyder", "wwf", "Enhancement talent"], ["Edward James", "wwf", "Enhancement talent"], ["Corey Sweet", "wwf", "Enhancement talent"], ["Dick Osborne", "wwf", "Enhancement talent"], ["Willard Moody", "wwf", "Enhancement talent"]];

// Talent File: one file per wrestler, shown at #file (the first one is also the front-page spotlight).
// "match" is a pattern that finds the wrestler in match listings (include tag-team and trio names).
// "earn" is the name used in the Talent Earnings tracker; career earnings come from there and add up month to month.
// These are the hand-written spotlight files. Every other rostered wrestler gets a file automatically (tools/talent_engine.js),
// and records are worked out from the results; "record" here overrides the computed one if set.
const TALENT_FILES = [
 {"slug": "eddie-guerrero", "name": "Eddie Guerrero", "match": "Eddie(?! Gilbert)|Los Guerreros", "earn": "Eddie Guerrero", "record": "9–0", "since": "1991-07-03", "blurb": "Still unbeaten in two countries. Eddie is 7–0 in CMLL with Chavo and Fuerza, including a ****1/2 Tercias semifinal win over Atlantis, Ángel Azteca and Rayo de Jalisco Jr., and 2–0 on USWA's Worldwide, where he beat the Spellbinder at ****1/4 in Jonesboro."},
 {"slug": "jushin-liger", "name": "Jushin Liger", "match": "Liger", "earn": "Jushin Liger", "record": "11–3–1", "since": "1991-07-04", "blurb": "Three promotions, one month. Liger holds the IWGP Junior title in New Japan, pinned Último Dragón in CMLL, and went 1–2 with Brian Pillman in WCW: the rubber match in Inglewood 7/23 went to Pillman at ***3/4, and they shook hands. Now the flight home to defend against El Samurai at Sumo Hall 7/30."},
 {"slug": "rick-rude", "name": "Rick Rude", "match": "Rick Rude|\\bRude\\b(?! Awakening)", "earn": "Rick Rude", "record": "5–5", "since": "1991-07-01", "blurb": "The new WCW U.S. Champion. Rude ended Sting's reign in a 27-minute war in Charleston, WV (****3/4) with Paul E. in his corner, beat Doug Furnas in Sapporo with the belt over his shoulder (****), then lost the Inglewood tag with Eaton to Windham & Steiner and laid Windham out after the bell. Budokan and Johnny Ace are next."},
 {"slug": "brian-pillman", "name": "Brian Pillman", "match": "Pillman", "earn": "Brian Pillman", "record": "7–4", "since": "1991-07-04", "blurb": "Flyin' Brian opened July on New Japan's tour, then came home to trade wins with Jushin Liger and won the rubber match in Inglewood 7/23 with a springboard clothesline (***3/4). The rest of the month is Paul E.'s crew: Bobby Eaton, Larry Zbyszko and the telephone."},
 {"slug": "stan-hansen", "name": "Stan Hansen", "match": "Hansen", "earn": "Stan Hansen", "record": "4–3–1", "since": "1991-07-01", "blurb": "Working the USWA and All Japan at once with Dan Spivey. Misawa pinned him with the Tiger Driver in Sapporo 7/21; two nights later in Yokohama he pinned Akira Taue with the lariat and flattened Jumbo Tsuruta after the bell. Jumbo, one-on-one, is next on 7/25."},
 {"slug": "sting", "name": "Sting", "match": "Sting", "earn": "Sting", "record": "7–3", "since": "1991-07-05", "blurb": "Sting's last month in WCW. He beat Big Van Vader in a five-star main event in Salisbury, then lost the U.S. Title to Rick Rude in Charleston, WV on 7/19, his final WCW date. He's bound for New Japan full-time, with the Tokyo Dome on 1/4/92."}
];
const SPOTLIGHT = TALENT_FILES[0];

// Headline ticker: newest first. The site shows at most 15, keeping every promotion's newest.
const TICKER = [
 [
  "<b>ASW</b> York Hall: Haystacks defends the British title against Brookside on 11/30; Blackpool tag tournament 11/16. Tickets on sale",
  "asw-autumn-dates-0724"
 ],
 [
  "<b>GWF</b> Dallas: the Global Wrestling Federation opens at the Sportatorium Friday, with ESPN five days a week from 7/29",
  "gwf-global-comes-to-dallas-0724"
 ],
 [
  "<b>WCW</b> Inglewood: Pillman beats Liger to win the series; Koloff and Luger go to a double count-out before 10,400",
  "wcw-no-winner-inglewood-0723"
 ],
 [
  "<b>AJPW</b> Yokohama: MVC keep the World Tag titles; Misawa wants them again in Osaka. Bulldogs & Ace ****1/2",
  "ajpw-mvc-hold-on-0723"
 ],
 [
  "<b>NJPW</b> Sendai: Mutoh makes Inoki tap to the STF; Inoki accepts him for Sumo Hall",
  "njpw-mutoh-taps-inoki-0722"
 ],
 [
  "<b>FMW</b> Kochi: Pogo, Titan & Boulder win a 35-minute bunkhouse brawl, *****1/4",
  "fmw-war-in-kochi-0722"
 ],
 [
  "<b>WCW</b> Nashville: Koloff keeps the title when Luger is counted out; Paul E. helps Zbyszko beat Pillman",
  "wcw-koloff-keeps-it-0722"
 ],
 [
  "<b>NJPW</b> Ken Patera re-signs: 40 cards and a 5% raise",
  "njpw-patera-resigns-0722"
 ],
 [
  "<b>USWA</b> WCW cease-and-desist: Worldwide becomes the Mid-South Showcase starting Evansville 7/24",
  "uswa-worldwide-renamed-0722"
 ],
 [
  "<b>CMLL</b> Puebla: Octagón makes Masakre submit, then demands his mask; Blue Panther taps out El Dandy",
  "cmll-octagon-demands-answer-0721"
 ],
 [
  "<b>AJPW</b> Sapporo: Misawa pins Hansen and calls out MVC for Yokohama; Rude back a champion with a **** win over Furnas",
  "ajpw-misawa-pins-hansen-0721"
 ],
 [
  "<b>WCW</b> Knoxville: Windham goes 19 minutes with Vader in Sting's spot; Freebirds retain over the Killer Bees",
  "wcw-windham-takes-knoxville-0721"
 ],
 [
  "<b>WWF</b> Toronto: Perfect escapes SATO with Heenan's help as LOD retain; Animal hurt",
  "wwf-toronto-perfect-sato-0721"
 ],
 [
  "<b>WWF</b> Challenge: Martel makes Snuka submit, puts SATO on notice",
  "wwf-challenge-ep1-martel-0721"
 ],
 [
  "<b>ASW</b> Sonny Beach signs with All Star on a non-exclusive deal",
  "asw-sonny-beach-signs-0719"
 ],
 [
  "<b>TWA</b> Idol wins with his feet on the ropes",
  "twa-feet-on-the-ropes"
 ]
];

FINANCE._streams = ["Merchandise", "TV rights", "Pay-per-view share", "Home video", "900 hotline", "Licensing", "Programs & magazines", "Concessions & parking", "Talent loan fees", "Sponsorships", "Tuition"];
/* Promotion costs: the operating model behind every Finance tab (set 2026-11-23).
   Rates are 1991 US dollars. Per show: rent and ads are a share of the gate with a floor,
   tax is a share of the gate, the rest are flat amounts per show. TV tapings add tv, PPVs add ppv.
   Monthly costs (office, tvMonthly) count day by day to the world date. tvMonthly replaces per-taping TV costs.
   ppvPrice/ppvShare: PPV buy price and the promotion's share of PPV revenue (WWF: $30, 50%, from SummerSlam 91 on; USWA: $15, 50%, from Star Wars 1991). Announcers and office staff
   come from the Contracts tab (tier O). homeRent/home: rent share at the promotion's own building.
   To log a real figure for one show, add costs:{rent:12000,...} to that row in FINANCE.<key>.rows. */
FINANCE._costLabels = {talent:"Talent payroll",pool:"Champions' pool (3% of each gate, split among the champions on the card)",staff:"Announcers & office staff",rent:"Building rent",tax:"Admission & entertainment tax",event:"Ushers, security & box office",ring:"Ring crew & ring truck",ads:"Advertising & promotion",travel:"Travel & hotels",tv:"TV production",ppv:"Pay-per-view production",cogs:"Merchandise (cost of goods)",office:"Office & overhead",loan:"Talent loan fees (to the home promotion)"};
FINANCE._costs = {
 wwf:{rent:[0.15,4000],tax:0.05,event:5000,ring:3000,ads:[0.06,3000],travel:6000,tv:0,tvMonthly:300000,ppv:500000,ppvPrice:30,ppvShare:0.5,cogs:0.40,office:1200000},
 wcw:{rent:[0.15,3000],tax:0.05,event:3500,ring:2500,ads:[0.06,2000],travel:8000,tv:40000,ppv:350000,cogs:0.40,office:700000},
 uswa:{rent:[0.12,1500],tax:0.04,event:800,ring:400,ads:[0.05,500],travel:600,tv:3000,ppv:25000,ppvPrice:15,ppvShare:0.5,cogs:0.40,office:40000},
 pp:{rent:[0.10,150],tax:0.04,event:100,ring:100,ads:[0,100],travel:0,tv:1500,cogs:0.40,office:2000},
 ajpw:{rent:[0.15,5000],tax:0.10,event:3000,ring:2000,ads:[0.05,2000],travel:12000,tv:0,cogs:0.40,office:250000},
 njpw:{rent:[0.15,5000],tax:0.10,event:3000,ring:2000,ads:[0.05,2000],travel:12000,tv:0,cogs:0.40,office:300000},
 fmw:{rent:[0.15,1500],tax:0.10,event:600,ring:500,ads:[0.05,800],travel:3000,tv:0,cogs:0.40,office:30000},
 cmll:{rent:[0.15,1000],home:"Mexico City",homeRent:[0.03,0],tax:0.08,event:1500,ring:500,ads:[0.03,500],travel:1000,tv:0,cogs:0.40,office:80000},
 asw:{rent:[0,0],tax:0,event:0,ring:300,ads:[0,0],travel:500,tv:0,cogs:0.40,office:3000},
 twa:{rent:[0.15,1000],tax:0.05,event:400,ring:400,ads:[0.05,600],travel:1200,tv:0,cogs:0.40,office:3000},
 gwf:{rent:[0.12,800],tax:0.05,event:500,ring:400,ads:[0.05,500],travel:300,tv:2500,cogs:0.40,office:0} /* office 0 until the GWF runs its first card; set to about 15000 a month from the debut month */
};
/* TV rights: monthly money each promotion gets from its TV partners (1991 US dollars, estimates).
   Counted day by day through the world date, all month long. */
FINANCE._tv = {
 wcw:{amt:800000,note:"TBS and TNT rights fee from Turner Broadcasting"},
 wwf:{amt:1000000,note:"USA Network rights fee plus syndicated ad sales (Superstars, Challenge)"},
 uswa:{amt:12000,note:"Memphis and regional syndication ad sales"},
 pp:{amt:0,note:"No TV deal"},
 ajpw:{amt:750000,note:"Nippon TV rights fee"},
 njpw:{amt:900000,note:"TV Asahi rights fee (World Pro Wrestling)"},
 fmw:{amt:0,note:"No TV in 1991; video sales only"},
 cmll:{amt:40000,note:"Televisa and regional TV fees"},
 asw:{amt:0,note:"Off ITV since 1988"},
 twa:{amt:0,note:"No TV deal"},
 gwf:{amt:35000,start:"1991-07-29",est:1,note:"ESPN barter deal: GWF sells its own commercial time in the weekday 4:00 hour (ESPN pays no rights fee); starts with the first airing Monday 7/29"}
};
/* Months before July 1991 count TV rights only from these months (the promotion's TV was already on the air):
   the USWA's Championship Wrestling started on WMC-TV 9/1/1990. */
FINANCE._tvFrom = {uswa:"1990-09"};
/* Recurring monthly revenue other than TV: counted day by day through the world date, like TV rights. */
FINANCE._recurring = [
 {p:"wcw",stream:"900 hotline",amt:12500,note:"WCW Hotline, hosted by Jim Ross ($150,000 a year)"},
 /* WCW licensing (set 2026-11-27): real 1991 licensees, royalty numbers are estimates. See booking-sheets/wcw-licensing-1991.md in the project. */
 {p:"wcw",stream:"Licensing",amt:22000,note:"Galoob action figures and ring playsets (royalty guarantee; the line is built on Flair, Sting and Luger, and sells at clearance; deal ends 12/31/91)"},
 {p:"wcw",stream:"Licensing",amt:14000,note:"Impel trading cards (1991 WCW set, 162 cards)"},
 {p:"wcw",stream:"Licensing",amt:5000,note:"Championship Marketing trading cards (1991 WCW set, 110 cards)"},
 {p:"wcw",stream:"Licensing",amt:12000,note:"Apparel, posters and souvenirs at retail (Turner licensing)"},
 {p:"wcw",stream:"Licensing",amt:3000,note:"Video game royalties (FCI's WCW World Championship Wrestling, NES)"},
 /* WWF licensing (set 2026-11-27): real 1991 licensees, royalty numbers are estimates. See booking-sheets/wwf-licensing-sponsorship-1991.md in the project. */
 {p:"wwf",stream:"Licensing",amt:650000,note:"Hasbro action figures and rings (since 1990)"},
 {p:"wwf",stream:"Licensing",amt:180000,note:"LJN/Acclaim home video games (NES WrestleMania Challenge, Game Boy Superstars)"},
 {p:"wwf",stream:"Licensing",amt:60000,note:"Technos arcade games (WWF Superstars, WrestleFest)"},
 {p:"wwf",stream:"Licensing",amt:30000,note:"Ocean Software computer games (Europe)"},
 {p:"wwf",stream:"Licensing",amt:90000,note:"Classic Games trading cards and board games (1991 WWF set, 150 cards)"},
 {p:"wwf",stream:"Licensing",amt:40000,note:"Merlin stickers and cards (UK and Europe)"},
 {p:"wwf",stream:"Licensing",amt:350000,note:"Apparel, posters, costumes, school supplies and other retail licensees"},
 /* Power Pro academy tuition (Sean, 2026-11-27): class of 10 at $2,500, a new intake every 6 months = $25,000 an intake (raised from 8 the same day). See booking-sheets/indie-revenue-twa-powerpro-1991.md in the project. */
 {p:"pp",stream:"Tuition",amt:4167,note:"USWA Wrestling Academy tuition (class of 10 at $2,500 = $25,000, a new intake every 6 months)"}
];
/* Signed sponsorship and licensing deals, shown on each Finance tab under "Signed deals" (set 2026-11-27).
   The money itself is counted elsewhere: licensing in FINANCE._recurring above, sponsorships show by show in
   FINANCE.<key>.other (stream "Sponsorships") once the show has aired. from/to are the deal's dates. */
FINANCE._deals = [
 {p:"cmll",kind:"Sponsorship",partner:"Cerveza Montealto",what:"Presenting sponsor of the Friday Televisa show (Viernes Espectacular), the ring apron and turnbuckles at every Televisa taping, and the only beer sold at Arena México and Arena Coliseo",terms:"$3,000 a Televisa episode, $2,500 a taping for the ring, $750 a card at Arena México or the Coliseo; $1,000 bonus for an episode rated 10.0 or better",from:"1991-07-26",to:"1991-12-13"},
 {p:"cmll",kind:"Sponsorship",partner:"Llantas Centauro",what:"Title sponsor of Verano de Escándalo, and the Copa Centauro for the first CMLL World Trios Champions",terms:"$15,000; first refusal on the 58th Anniversary (9/6)",from:"1991-07-26",to:"1991-07-26"},
 {p:"wwf",kind:"Sponsorship",partner:"Nintendo",what:"The Nintendo Slam of the Week on WWF Superstars: a billboard and one commercial in each episode. No signs in the arena",terms:"$15,000 a Superstars episode",from:"1991-07-27",to:"1991-12-31"},
 {p:"wwf",kind:"Sponsorship",partner:"Gatorade",what:"Presenting sponsor of SummerSlam '91 on the pay-per-view broadcast, with a WrestleMania VIII trip sweepstakes on WWF TV and in WWF Magazine. Nothing in the building",terms:"$250,000; first refusal on Survivor Series '91",from:"1991-08-26",to:"1991-08-26"},
 {p:"wwf",kind:"Licensing",partner:"Hasbro",what:"Action figures and rings",terms:"$650,000 a month"},
 {p:"wwf",kind:"Licensing",partner:"LJN / Acclaim",what:"Home video games (NES, Game Boy)",terms:"$180,000 a month"},
 {p:"wwf",kind:"Licensing",partner:"Technos Japan",what:"Arcade games (WWF Superstars, WrestleFest)",terms:"$60,000 a month"},
 {p:"wwf",kind:"Licensing",partner:"Ocean Software",what:"Computer games (Europe)",terms:"$30,000 a month"},
 {p:"wwf",kind:"Licensing",partner:"Classic Games",what:"Trading cards (1991 set, 150 cards) and board games",terms:"$90,000 a month"},
 {p:"wwf",kind:"Licensing",partner:"Merlin",what:"Stickers and cards (UK and Europe)",terms:"$40,000 a month"},
 {p:"wwf",kind:"Licensing",partner:"Other retail licensees",what:"Apparel, posters, costumes, school supplies",terms:"$350,000 a month"},
 {p:"uswa",kind:"Sponsorship",partner:"AutoZone",what:"Presenting sponsor of Championship Wrestling (live Saturdays on WMC-TV), and the ring apron at every USWA card",terms:"$1,500 a Championship Wrestling episode; apron $250 a Mid-South Coliseum card, $150 every other card",from:"1991-07-24",to:"1991-12-31"},
 {p:"uswa",kind:"Sponsorship",partner:"Piggly Wiggly",what:"Presenting sponsor of the Mid-South Showcase, and Piggly Wiggly Family Night at the Monday Coliseum card ($2 off a ticket with a store receipt)",terms:"$500 a Showcase episode; $400 a Coliseum card",from:"1991-07-24",to:"1991-12-31"},
 {p:"uswa",kind:"Sponsorship",partner:"Coca-Cola Bottling Co. of Memphis",what:"Turnbuckle pads at every card and the only soft drink sold at the Mid-South Coliseum",terms:"$400 a Coliseum card, $100 every other card",from:"1991-07-24",to:"1991-12-31"},
 {p:"uswa",kind:"Sponsorship",partner:"Corky's Bar-B-Q",what:"The Corky's Interview of the Week on Championship Wrestling, and a barbecue stand on the Coliseum concourse",terms:"$250 a Championship Wrestling episode; $300 a Coliseum card",from:"1991-07-24",to:"1991-12-31"},
 {p:"uswa",kind:"Sponsorship",partner:"Ringside banner rail",what:"Banners on the guard rail and the balcony: Mid-South car dealers, furniture stores, radio stations, pawn shops",terms:"$800 a Coliseum card, $250 a road card, $150 a TV studio show",from:"1991-07-24",to:"1991-12-31"},
 {p:"uswa",kind:"Sponsorship",partner:"Holiday Inn",what:"Official hotel of the USWA: rooms for the crew on the road",terms:"In kind: saves about $300 in travel a road card",from:"1991-07-24",to:"1991-12-31"},
 {p:"wcw",kind:"Licensing",partner:"Galoob",what:"Action figures and ring playsets",terms:"$22,000 a month (royalty guarantee)",to:"1991-12-31"},
 {p:"wcw",kind:"Licensing",partner:"Impel",what:"Trading cards (1991 set, 162 cards)",terms:"$14,000 a month"},
 {p:"wcw",kind:"Licensing",partner:"Championship Marketing",what:"Trading cards (1991 set, 110 cards)",terms:"$5,000 a month"},
 {p:"wcw",kind:"Licensing",partner:"Turner licensing",what:"Apparel, posters and souvenirs at retail",terms:"$12,000 a month"},
 {p:"wcw",kind:"Licensing",partner:"FCI",what:"Video game royalties (WCW World Championship Wrestling, NES)",terms:"$3,000 a month"},
 {p:"pp",kind:"Tuition",partner:"USWA Wrestling Academy students",what:"Training at the academy (trainers Rocky Johnson, Ron Bass and Buzz Sawyer), with students moving on to excursions or syndicated TV after 6 months",terms:"$2,500 a student, class of 10, a new intake every 6 months ($25,000 a class, about $4,167 a month)",from:"1991-07-01"}
];
// Front page: lead, rest of the world, backstage, breaking, booker's desk. Refreshed each time the world clock advances.
const FRONT = {"asOf": "1991-07-24", "lead": {"p": "ajpw", "kicker": "AJPW · Yokohama · July 23", "id": "ajpw-mvc-hold-on-0723", "title": "Miracle Violence Hold On, and Misawa Wants One More", "dek": "Steve Williams pinned Kenta Kobashi to keep the World Tag titles, and Misawa asked for the champions again in Osaka.", "paras": ["Mitsuharu Misawa and Kenta Kobashi took the Miracle Violence Connection 23 minutes in Yokohama before Steve Williams drove Kobashi down with the Doctor Bomb. MVC keep the World Tag Team titles, and Williams still hasn't been pinned on the tour. Misawa took the microphone and asked for them again in Osaka on Thursday, no belts, with another title shot if Super Generation win.", "Stan Hansen pinned Akira Taue and lariated Jumbo Tsuruta after the bell ahead of their Osaka singles match, and the Bulldogs & Johnny Ace beat the Fantastics & Too Cold Scorpio at ****1/2. Masanobu Fuchi missed the show; Dan Kroffat filled in and took Abdullah's fork after the bell, four days before his All Asia defense at Budokan. Yokohama drew 4,000 for $120,000, and the tour has passed $1.1 million."]}, "rest": [["wcw", "WCW · Inglewood", "wcw-no-winner-inglewood-0723", "Koloff and Luger: No Winner in Inglewood", "10,400 at the Forum, the best house of the month. Pillman won the series with Liger at ***3/4; the title match ended on the floor again."], ["njpw", "NJPW · Sendai · July 22", "njpw-mutoh-taps-inoki-0722", "Mutoh Taps Inoki with Chono's Hold", "Keiji Mutoh made Antonio Inoki submit to the STF in Sendai, and Inoki answered by accepting him for Sumo Hall."], ["fmw", "FMW · Kochi", "fmw-war-in-kochi-0722", "35 Minutes of War in Kochi", "Pogo, Titan & Boulder beat Onita, Asako & Fuji in a 35:23 falls-count-anywhere bunkhouse brawl, *****1/4, the best match FMW has had."], ["wcw", "WCW · Nashville", "wcw-koloff-keeps-it-0722", "Koloff Keeps It, Luger Counted Out", "Lex Luger's rematch ended in a count-out on the first night of Race's every-town loop. Paul E. Dangerously decided three undercard matches."], ["ajpw", "AJPW · Sapporo", "ajpw-misawa-pins-hansen-0721", "Misawa Puts Hansen Down, Then Calls Out the Champions", "Misawa pinned Stan Hansen with the Tiger Driver and challenged MVC for Yokohama with Kobashi. Jumbo walked away without a word."]], "backstage": [["wcw", "WCW · Backstage", "wcw-observer-inglewood-0723", "A Big House and a Flat Main Event", "$156,000 at the Forum. Butch Reed's travel ran late and he missed the show; Simmons vs. Hughes moved to San Diego."], ["ajpw", "AJPW · Backstage", "ajpw-observer-yokohama-0723", "Setting Up Thursday", "The tour passes $1.1 million. Fuchi no-showed, and the office turned it into an angle with Kroffat."], ["njpw", "NJPW · Backstage", "njpw-observer-sendai-0722", "Inoki Taps, and the Undercard Steals It", "Sendai drew $92,500, the fourth-best gate of the tour. Aoyagi-Goto was meant to be a blow-off and went to a draw."], ["fmw", "FMW · Backstage", "fmw-observer-kochi-0722", "The Best Match in FMW History", "Kochi drew 2,215 for $22,150. The bunkhouse brawl went nearly twice its booked time; the undercard went below zero twice."], ["wcw", "WCW · Backstage", "wcw-observer-nashville-0722", "Two Count-Outs and a Lot of Paul E.", "7,200 and $72,000, about a thousand short of the projection. Zbyszko left with Paul E.; Arn still hasn't decided."], ["njpw", "NJPW · News", "njpw-patera-resigns-0722", "Patera Re-signs", "Ken Patera signed a new 40-card deal with New Japan with a 5% raise."], ["wwf", "WWF · Backstage", "wwf-observer-toronto-0721", "Two Great Matches and a Bad Main Event", "Perfect-SATO and Mountie-Douglas both hit ****1/4 in Toronto. Animal's elbow is the worry with Chicago six days away."], ["ajpw", "AJPW · Backstage", "ajpw-observer-sapporo-0721", "Misawa Gets the Fall That Matters", "Giving Misawa the pin on Hansen tells you who the office sees as the next man. The tour gate is $993,507 through eleven nights."], ["cmll", "CMLL · Backstage", "cmll-observer-puebla-0721", "Panther's Better Finish", "Blue Panther made El Dandy submit through the Infernales' run-in, ****1/4 for the second time this month. With the top names held for Verano, Puebla drew 2,800."], ["uswa", "USWA · Backstage", "uswa-observer-dallas-0720", "The Sportatorium Sells Out", "4,500 paid $49,500 and spent $3 a head on merchandise, the best per-head number of the summer. Flair has no USWA date booked yet."]], "breaking": [["wcw-no-winner-inglewood-0723", "Pillman wins the series", "Brian Pillman beat Jushin Liger at ***3/4 in Inglewood, Liger's last WCW date."], ["ajpw-mvc-hold-on-0723", "MVC keep the gold", "Williams pinned Kobashi in Yokohama; Misawa wants MVC again in Osaka 7/25."]], "desk": ["<b>Koloff vs. Luger:</b> double count-out in Inglewood 7/23, the second straight night on the floor. Oakland 7/26 next.", "<b>Rude vs. Windham:</b> Rude laid Windham out with the U.S. belt after the Inglewood tag.", "<b>Super Generation vs. MVC</b> again in Osaka 7/25, non-title, with a title shot on the line.", "<b>Koloff vs. Luger:</b> count-out in Nashville 7/22. The rematch goes every town; Inglewood 7/23 next.", "<b>Paul E.'s team:</b> Zbyszko left Nashville with him; Arn stared at him after his win. San Diego 7/24 is where he lays it out.", "<b>Mutoh vs. Inoki</b> at Sumo Hall 7/30, after Mutoh made Inoki tap in Sendai.", "<b>Aoyagi vs. Goto</b> ended in a draw, not a blow-off. Goto goes to FMW full-time after the tour.", "<b>Onita vs. Pogo:</b> Kochi went *****1/4. Where and how the blow-off happens is To establish.", "<b>Animal's elbow:</b> LOD kept the tag titles in Toronto, but Animal is out about a card. Chicago 7/27 and the SummerSlam tag plans need checking.", "<b>Sid</b> watched Hogan beat the Warlord from Wippleman's corner. Hogan vs. Sid at SummerSlam?", "<b>Arn & Zbyszko:</b> Paul E. made his pitch. Arn is listening; Zbyszko wants to know his cut.", "<b>Octagón vs. Masakre:</b> the mask match is on the table, but Masakre's stakes are To establish.", "<b>Jumbo at ringside:</b> he tripped Eigen in the Abdullah DQ in Sapporo and left Misawa without a word. MVC vs. Misawa & Kobashi in Yokohama 7/23.", "<b>Blue Panther</b> made El Dandy submit non-title in Puebla. When does he get the Light Heavyweight title shot?", "<b>Ric Flair</b> has no USWA date after his Dallas win, and the Texas Outlaws want him.", "<b>Dennis Condrey</b> teamed with the babyface Nightmares in Dallas. Turn or mistake?", "<b>Verano 7/26:</b> the first CMLL World Trios title, Konnan's title vs. Vampiro's hair, and Yamada vs. Diabólica, hair vs. hair. <b>Jumbo vs. Williams</b> at Budokan 7/27; <b>Chōshu vs. Chono</b> at Sumo Hall 7/30.", "<b>Sonny Beach</b> signed with All Star; debut To establish.", "<b>SummerSlam vs. the Omni:</b> WWF and WCW go head to head again on 8/25."]};
