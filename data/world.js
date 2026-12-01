/* TNM World Wrestling Report: world-wide data (world date, ticker, talent exchange, arrivals, departures). */

const WORLD_DATE = "1991-07-27";   // move this forward as the world advances

const SHARED = [["Bruise Brothers (Ron & Don Harris)", "WCW", "TWA", "Working both for now. WCW Dark Circle. Lost to Landell & Armstrong at Super Summer Sizzler '91."], ["Billy Joe Travis", "TWA", "AJPW", "On the AJPW Summer Action Series (7/5–7/27). Out of the TWA for July."], ["Bam Bam Bigelow", "TWA", "NJPW", "TWA main eventer. Signed with NJPW 7/4 and on the Summer Crush tour through 7/30. Back for TWA 8/2."], ["Rick Rude", "WCW", "AJPW", "Works both. AJPW 7/1, 7/5, 7/9, 7/11 so far. Flew back for Richmond 7/7. Greenville 7/13 and the Bash 7/14 next."], ["Abdullah the Butcher", "WCW", "AJPW", "AJPW 7/1, 7/3, 7/5, 7/9, 7/11. ⚠ Conflict: worked WCW Columbus 7/8 and AJPW Kanazawa 7/9. Pulled from the Bash."], ["Stan Hansen", "USWA", "AJPW", "Shuttles between them. Missed AJPW Niigata 7/7 while in USWA."], ["Dan Spivey", "USWA", "AJPW", "Same shuttle as Hansen. Both join Ellering's USWA stable 7/27."], ["Toshiaki Kawada", "AJPW", "USWA", "USWA deal over: wanted to re-sign, but All Japan asked for him back full-time. Turned down Ellering."], ["Eddie Guerrero", "CMLL", "USWA", "4–0 in CMLL. Not on the USWA July plan after 7/3."], ["El Hijo Del Santo", "CMLL", "USWA", "On both rosters."], ["Jushin Liger", "WCW", "NJPW", "Guest in CMLL Acapulco 7/17, so he misses NJPW Fukuoka 7/18. IWGP Junior Champion. ⚠ Worked NJPW 7/5 and 7/6 while booked in WCW Philly and Atlanta. Sumo Hall title defense vs. El Samurai (replacing the injured Pegasus Kid) depends on WCW dates."], ["Brian Pillman", "WCW", "NJPW", "⚠ Worked NJPW 7/4 and 7/6 around WCW Philly 7/5. Kept off NJPW while he has U.S. dates."], ["Mike Rotunda (IRS)", "WWF", "NJPW", "CMLL Acapulco 7/17 vs. Atlantis. ⚠ IRS in the WWF. Worked NJPW Osaka 7/6, the same night as WWF Anaheim."], ["Owen Hart (Blue Blazer)", "WWF", "NJPW", "CMLL Acapulco 7/17 as the Blazer, then WWF Richfield 7/18. ⚠ Blue Blazer in NJPW 7/4, 7/5, 7/10 around WWF Calgary 7/8 and Edmonton 7/9."], ["Sting", "WCW", "Gave notice to WCW 7/18. Going to NJPW full-time at New Japan's request: G1 Climax in August as the top babyface foreigner, building to Wrestle Kingdom (January 4, 1992, Tokyo Dome). WCW agreed. Last WCW date To establish.", "Listed in NJPW as \"Sting 1992.\" No NJPW dates."], ["El Gigante", "WCW", "NJPW", "NJPW 7/4 and 7/5, WCW Atlanta 7/6. Tight but doable."], ["Great Muta", "WCW", "NJPW", "Same man as Keiji Mutoh (one Talent File). Never booked in both at once: in Japan for New Japan 7/29–8/11 (Morioka, Sumo Hall, G1), off WCW from 7/26. Last WCW date before the trip: San Bernardino 7/25."], ["Big Van Vader", "WCW", "NJPW", "On the NJPW roster. No NJPW dates booked."], ["Masanobu Fuchi", "AJPW", "(NJPW, released)", "Worked NJPW 7/4 and 7/5, then released. AJPW only."], ["Toshiyo Yamada", "CMLL", "Joshi", "Touring CMLL. 2–0, beat Ultimo Dragón and La Diabólica."], ["Black Magic", "CMLL", "ASW", "Foreign rudo in CMLL. Unused by ASW so far; keep him off July ASW Wednesdays."], ["The Lightning Kid", "CMLL", "Power Pro", "CMLL debut 7/12. Power Pro's Power Hour is 7/28."], ["Kevin Sullivan", "FMW", "CMLL?", "Walked out of WCW 7/8 and signed with FMW (50 cards). Debuted on the Summer tour in Sagamihara 7/19: tombstoned Yukihide Ueno and Ricky Fuji, then shook Mr. Pogo's hand. Still talking to CMLL about Gran Prix dates; check before booking him past July."]];

// Arrivals Board (World → Arrivals), April 1991 to January 1992. Women and minis are searched as well as the men (Sean, 2026-11-29). [date, where, wrestler, kind, notes, 1 if on a roster in this world, export file if one is built].
// kind: "debut" (career debut: build an export), "arrival" (new promotion: hire or move the export), "gimmick" (new gimmick or return: update the export).
// In-world arrivals come from each promotion's own `arrivals` list, if it has one.
const ARRIVALS = [["4/16/91", "WWF", "Beverly Brothers (Beau & Blake)", "gimmick", "Tryout as the Destruction Crew at a Challenge taping in Cedar Rapids. Repackaged as the Beverlys in May. In this world they're on the WWF roster.", 1, ""], ["April '91", "NJPW", "Osamu Nishimura", "debut", "Career debut out of the NJPW dojo.", 1, "NJPW Young Lions 1991.tnm"], ["5/5/91", "FMW", "Eiji Ezaki", "debut", "FMW debut out of the FMW dojo. Future Hayabusa.", 1, "FMW 1991.tnm"], ["5/13/91", "WCW", "Steve Austin", "arrival", "WCW debut vs. Chuck Coates, Fayetteville. In this world he stayed with the USWA.", 1, ""], ["5/19/91", "WCW", "Oz (Kevin Nash)", "gimmick", "Gimmick debut at SuperBrawl, with the Great Wizard. In this world he's on the WCW roster as Ozz.", 1, ""], ["5/19/91", "WCW", "Johnny B. Badd", "arrival", "TV debut at SuperBrawl. In this world he's on USWA's Power Pro roster.", 1, ""], ["5/28/91", "WWF", "Sid Justice", "arrival", "Untelevised debut at a Superstars taping in Tucson. Vignettes from June. In this world he's in the WWF with Harvey Wippleman.", 1, ""], ["6/18/91", "WWF", "Mike Stone (Michael Modest)", "arrival", "WWF TV taping as Mike Stone, in his first year. In this world he's on USWA's Power Pro roster.", 1, ""], ["6/22/91", "FMW", "Masashi Honda", "debut", "FMW debut vs. Akihito Ichihara. Future Mr. Gannosuke.", 1, "FMW 1991.tnm"], ["8/1/91", "Shoot", "Mitsuya Nagai", "debut", "RINGS debut vs. Herman Renting.", 0, ""], ["8/4/91", "Joshi", "Mizuki Endo", "debut", "LLPW debut.", 0, ""], ["9/5/91", "WCW", "Bill Kazmaier", "arrival", "Arrival. \"World's Strongest Man.\"", 0, "Bill Kazmaier.tnm"], ["9/9/91", "WWF", "Scott Taylor", "debut", "Career debut. In this world he's already in the USWA.", 1, ""], ["Sept '91", "WCW", "Van Hammer", "debut", "Career debut. Heavy-metal rocker.", 0, ""], ["9/20/91", "Japan", "Masayoshi Motegi", "debut", "Career debut. W*ING junior.", 0, ""], ["10/4/91", "Joshi", "Kumiko Maekawa", "debut", "AJW debut. Karate background.", 0, ""], ["10/4/91", "Joshi", "Chikako Shiratori", "debut", "AJW debut.", 0, ""], ["10/21/91", "WWF", "Chris Chavis (Tatanka)", "arrival", "Vignettes first. TV in Feb '92. Also on USWA's Power Pro roster.", 1, ""], ["11/5/91", "WCW", "Marcus Alexander Bagwell", "arrival", "Young babyface. Also on USWA's Power Pro roster.", 1, ""], ["11/10/91", "Indies", "Rick Michaels", "debut", "Georgia.", 0, ""], ["11/10/91", "Indies", "Stevie Richards", "debut", "Philadelphia (date disputed).", 0, ""], ["11/11/91", "WWF", "Chris Walker", "arrival", "Jumps from GWF.", 1, "GWF 1991.tnm"], ["11/18/91", "CMLL", "Rey Bucanero Jr.", "debut", "Age 17, nephew of Pirata Morgan.", 0, "Rey Bucanero Jr 1991.tnm"], ["11/20/91", "Indies", "Glenn Gilbertti", "debut", "Career debut. In this world he's back at the Power Pro academy as a student, re-enrolled with Tony DeVito and Mike Quackenbush.", 1, "Power Pro Rookies 1991.tnm"], ["Late '91", "WWF", "Repo Man", "gimmick", "Gimmick debut for Barry Darsow, after his last match as Demolition Smash (8/24). In this world he's still Smash in Demolition.", 1, ""], ["12/1/91", "WWF", "Owen Hart", "gimmick", "Return to the WWF. In this world he's already in the WWF, and works NJPW and CMLL too.", 1, ""], ["12/2/91", "WWF", "Brian Lee", "arrival", "Arrival.", 0, ""], ["12/7/91", "Shoot", "Volk Han", "debut", "RINGS debut vs. Akira Maeda.", 0, ""], ["12/7/91", "Shoot", "Hans Nijman", "debut", "RINGS, karate bout.", 0, ""], ["12/22/91", "Shoot", "Hiromitsu Kanehara", "debut", "UWF-i, vs. Masakazu Maeda.", 0, ""], ["12/22/91", "Shoot", "Masakazu Maeda", "debut", "UWF-i.", 0, ""], ["1991", "Indies", "Little Guido", "debut", "NJ. Shoot-style base.", 0, ""], ["1991", "Europe", "Alex Wright", "debut", "CWA, age 16. Son of Steve Wright.", 0, ""], ["1991", "Joshi", "Rie Tamada", "debut", "AJW class of '91.", 0, ""], ["1/11/92", "Joshi", "Michiko Omukai", "debut", "AJW. Delayed by injury.", 0, ""], ["7/31/91", "CMLL", "Pierrothito", "debut", "Career debut as a Mini-Estrella. In this world he's already on CMLL's minis roster.", 1, "CMLL 1991.tnm"], ["8/7/91", "Japan", "Hideki Hosaka", "debut", "Career debut (date not certain).", 0, ""], ["Oct '91", "WCW", "Madusa", "arrival", "Back from All Japan Women. Joins Paul E. Dangerously's Dangerous Alliance at Halloween Havoc (10/27) as Rick Rude's valet. In this world she isn't on a roster yet.", 0, "Women 1991.tnm"], ["11/25/91", "Joshi", "Command Bolshoi", "debut", "Career debut (date not certain).", 0, ""], ["1991", "Mexico", "La Parkita", "debut", "Mini-Estrella debut under a ring name never revealed. Later AAA's La Parkita.", 0, ""], ["8/9/91", "CMLL", "El Hijo del Solitario", "debut", "Arena México debut, teaming with Atlantis and Rayo de Jalisco Jr. to beat Los Brazos two falls to one. Not on CMLL's roster in this world.", 0, ""], ["8/9/91", "CMLL", "El Hijo del Lizmark", "gimmick", "Unmasked as Lizmark's son at Arena México after working as the masked \"El Hijo de ?\" from the Arena Coliseo card of 8/1. Not on CMLL's roster in this world.", 0, ""]];

// Departures Board (World → Departures). Retirements first (so exports can be retired), then deaths (for tribute shows), then other exits.
// RETIREMENTS: [date, where, wrestler, "Retired" or "Stepped away", notes, 1 if on a roster in this world]. July 1991 to January 1992.
const RETIREMENTS = [["Aug '91", "WCW", "Nikita Koloff", "Stepped away", "Left WCW to run his gym in Concord, NC. In this world he's WCW World Champion and has called it his last ride.", 1], ["8/26/91", "WWF", "Mr. Perfect", "Stepped away", "Back injury after losing the IC Title to Bret Hart at SummerSlam. Out of the ring for over a year; a Superstars commentator from November. In this world he's still IC Champion.", 1], ["12/6/91", "AJPW", "Dynamite Kid", "Retired", "Last night of the Real World Tag League at Budokan, announced that day. He and Johnny Smith beat Johnny Ace & Sunny Beach. In this world he's still a British Bulldog in All Japan.", 1], ["12/22/91", "Joshi", "Itsuki Yamazaki", "Retired", "Jumping Bomb Angel. Left JWP over its money troubles and to marry.", 0]];
// RETIRED_1991: retired in 1991, month not found. [where, wrestler, notes, on a roster]. RETIRED_1991_OTHERS: names only.
const RETIRED_1991 = [["PPW", "Rocky Johnson", "Retired from the ring and went on to train his son Dwayne. In this world he's head trainer at the USWA Wrestling Academy and still wrestles.", 1], ["PPW", "Ron Bass", "Retired from regular competition after a run of injuries. In this world he's an Academy trainer who still wrestles.", 1], ["PPW", "Buzz Sawyer", "Left WCW after a few California dates and worked the independents until his death (2/7/92). In this world he's an Academy trainer who still wrestles.", 1], ["WCW", "Harley Race", "Retired from the ring and stayed on as a manager. His last match was on the AWA's final TV taping. He's in the WCW and NJPW files here.", 1], ["UK", "Mark Rocco", "A heart condition ended his career; last match in January. He's in OldSchoolBrits.EXP.tnm.", 0], ["Memphis", "Tojo Yamamoto", "Retired in failing health. Died 2/19/92.", 0]];
const RETIRED_1991_OTHERS = ["Angelo Poffo", "Smith Hart", "Trudy Adams", "S. D. Jones", "Bugsy McGraw", "Bobby Jaggers", "Cody Michaels", "Dennis Stamp", "Donna Christanello", "Lady Blossom", "Joyce Grable", "Mike George", "Hirofumi Miura"];
// DEATHS: [date, name, notes, on a roster]. July 1991 to January 1992. DEATHS_NEXT: early 1992, so tributes can be planned ahead.
const DEATHS = [["7/6/91", "Mr. Moto", "Japanese-American heel of the 1950s and '60s.", 0], ["8/15/91", "Tank Morgan", "", 0], ["8/25/91", "Vivian Vachon", "Of the Vachon family, sister of Mad Dog and the Butcher. Former AWA Women's Champion.", 0], ["8/27/91", "Martín Karadagian", "Argentina's biggest wrestling star; created Titanes en el Ring.", 0], ["9/12/91", "Chris Von Erich", "Youngest of the Von Erich brothers, 21. Last match 3/31/91 for the WCWA. A Dallas tribute fits the USWA.", 0], ["9/30/91", "King Levinsky", "Heavyweight boxer who also wrestled.", 0], ["10/27/91", "Rocky Hata", "Japanese wrestler, 43.", 0], ["10/31/91", "Gene Anderson", "Minnesota Wrecking Crew with Ole; later a manager. Arn Anderson's on-screen uncle.", 0], ["11/9/91", "Abe Yourist", "Russian-born, b. 1909.", 0], ["11/10/91", "Dick the Bruiser", "Brawler, and owner and star of the WWA in Indianapolis.", 0], ["11/12/91", "Ripper Collins", "Loudmouth heel, a star in Hawaii.", 0], ["11/20/91", "Frank Sexton", "Boston AWA world champion in the 1940s.", 0], ["12/25/91", "Wilbur Snyder", "Dick the Bruiser's partner in the ring and in the Indianapolis office. Died six weeks after him.", 0]];
const DEATHS_NEXT = [["2/7/92", "Buzz Sawyer", "Died at 32. On Power Pro's roster in this world (Academy trainer).", 1], ["2/19/92", "Tojo Yamamoto", "Tennessee heel since the 1950s.", 0]];
// DEPARTURES: other real-world exits July 1991 to January 1992 (firings, walkouts, jumps). [date, where, wrestler, notes].
// In-world departures come from each promotion's own `departures` list, not from here.
const DEPARTURES = [["July 1991", "USWA", "Moondog Cujo", "Contract ran out and he didn't renew. Last of the three Moondogs to go: Rex and Spot carry on as a team with Honky Tonk Man. Exact last date To establish."], ["7/1/91", "WCW", "Ric Flair", "Fired as World Champion over a contract dispute with Jim Herd. Took the Big Gold Belt and went to the WWF. In this world he quit and signed with the USWA."], ["8/24/91", "WWF", "Smash (Barry Darsow)", "Last match as Demolition Smash, a loss to Davey Boy Smith. Repackaged as Repo Man later in the year. In this world he's still in Demolition."], ["Aug '91", "WCW", "Junkyard Dog", "Left WCW for the independents, two months after losing the Six-Man Tag titles. In this world he's still on the WCW roster."], ["8/26/91", "WWF", "The Ultimate Warrior", "Fired after the SummerSlam main event over a pay dispute. Held to his contract and sat out. In this world he's out with a neck injury from WrestleFest 7/14."], ["Oct '91", "WWF", "André the Giant", "Last WWF appearances, on crutches, during the UK tour in September and October. In this world he's in the USWA with Paul Ellering."], ["Oct '91", "WWF", "Paul Roma", "Left after Power & Glory split following SummerSlam. Resurfaced as a WCW Horseman in 1993. In this world Power & Glory are still a team."], ["Oct '91", "WWF", "Ricky Steamboat", "Gave notice, then walked out of the Fort Wayne TV taping when asked to lose to the Undertaker and IRS. Pulled from Survivor Series. In this world he's out with a torn right ACL (7/5)."], ["Late '91", "Mexico", "El Hijo del Santo", "Left the Tijuana WWA and vacated its Welterweight Title. Kept working the UWA. In this world he's with CMLL and the USWA."], ["Jan '92", "WWF", "Marty Jannetty", "Fired for drug possession, weeks before the Barber Shop window segment that split the Rockers aired. In this world he's on the WWF roster with Shawn Michaels."], ["1/26/92", "Tri-State", "Tri-State Wrestling Alliance", "Joel Goodhart's TWA closes over money problems; Eastern Championship Wrestling starts a month later. In this world Tri-State is still running, and its fate is To establish."], ["1/26/92", "Joshi", "Japan Women's Pro-Wrestling", "Closes. The roster splits into JWP Project (first show 4/3/92) and LLPW (8/29/92)."]];

// Women on any roster. Promotion pages list them in their own section. Add new women here when they join a roster.
/* Wrestlers outside CMLL who wrestle under a mask right now (the roster pages show a mask icon beside the name).
   CMLL's come from the Apuestas tab (data/apuestas.js, status "Masked"), so a mask lost there drops the icon on its own.
   July 1991, from the real record. Not listed while To establish: The Blue Blazer, Pegasus Kid. */
// One person, more than one name: the gimmick (key) shares the Talent File of the main name (value).
// His cards, roster spots, earnings, draw and titles under either name all count on the one file.
const SAME_PERSON = {"Big Bubba Rogers": "Big Boss Man", "Super Strong Machine": "Junji Hirata", "G.I. Bro": "Booker T", "Great Muta": "Keiji Mutoh", "Rasta the Voodoo Mon": "Kamala", "Scott Anthony": "Scotty Flamingo", "The Blue Blazer": "Owen Hart"};  // Big Bubba Rogers is Big Boss Man (Ray Traylor), one file (Sean, 2026-11-29)  // The Blue Blazer (NJPW, CMLL) is Owen Hart (Sean, 2026-11-29)  // Rasta the Voodoo Mon (GWF) is Kamala (Sean, 2026-11-28)
/* Young Lions (Sean, 2026-11-29): NJPW, AJPW and CMLL natives early in their careers who could be asked to go on an overseas excursion now.
   Shown with the plane icon on rosters, Talent Files and the "Young Lions" Show filter. Take a name off when he goes on excursion or moves up the card. */
const YOUNG_LIONS = new Set(["Hiroyoshi Tenzan", "Satoshi Kojima", "Osamu Nishimura", "Michiyoshi Ohara", "Masao Inoue", "Tsuyoshi Kikuchi", "Apolo Dantes", "Silver King"]);
const MASKED = new Set(["The Zebra Kid", "The Patriot", "Big Van Vader", "SATO", "Judge Dread", "Bill Watts", "El Samurai", "Mil Mascaras", "Dos Caras", "The Masked Avenger", "Nightmare Danny Davis", "Nightmare Ken Wayne", "Kato", "Kendo Nagasaki", "Leatherface", "The Gladiator"]);
const WOMEN = new Set(["Miss Elizabeth", "Missy Hyatt", "Alexandra York", "Kimberly", "La Diabólica", "Lola González", "Pantera Sureña", "Toshiyo Yamada", "Megumi Kudo", "Combat Toyoda", "Svetlana Goundarenko", "Debbie Combs", "Reggie Bennett", "Debbie Malenko", "Eriko Tsuchiya", "Yoshika Maedomari", "Keiko Iwami", "Kumiko Matsuda", "Yuki Morimatsu", "Rie Nakamura", "Yukie Nabeno", "Cynthia Moreno", "Diosa de Plata", "Esther Moreno", "India Sioux", "Irma Aguilar", "Irma González", "Karla Ivonne", "La Arpía", "La Briosa", "La Marquesa", "La Sirenita", "Lady Apache", "María del Ángel", "Martha Villalobos", "Neftaly", "Rossy Moreno", "Vicky Carranza", "Xóchitl Hamada", "Zuleyma"]);
/* Referees by promotion, from each circuit's REFEREES.DAT in TNM (2026-11-30). Shown in their own section on the roster pages. ASW and TWA crews made up 2026-11-30; Power Pro still carries TNM's default list: To establish. */
const REFEREES = {"wwf": [["Earl Hebner", "Dave Hebner's twin brother, who came up refereeing in the Carolinas before the WWF brought him in. He's best remembered for The Main Event in 1988, when he counted Hulk Hogan's shoulders down for Andre the Giant while the real Dave was locked in a closet. These days he works the top of the card."], ["Dave Hebner", "The WWF's senior referee and the twin who was locked away in 1988 while Earl took his place. He's worked the company's biggest matches since the mid-'80s. The locker room trusts him to keep a main event under control."], ["Joey Marella", "The son of Gorilla Monsoon, he grew up around the business and went straight into the stripes. He refereed Hogan and Andre in front of 93,000 at WrestleMania III. He's young, steady and works every level of the card."], ["Danny Davis", "A former referee who was suspended for helping the Hart Foundation cheat and then wrestled as \"Dangerous\" Danny Davis. He's back in the stripes now, and plenty of wrestlers still don't trust him. The office says he has paid his debt."], ["Mike Chioda", "Worked his way up from the ring crew to the referee's shirt. He's one of the youngest officials in the WWF and mostly works the undercard and house shows. The office sees him as a referee for the long haul."], ["Bill Alfonso", "A veteran official from the Florida territory who made the move to the WWF in the late '80s. He's known as a strict, by-the-book referee who doesn't let a count slide. He mostly works house shows and TV tapings."]], "wcw": [["Nick Patrick", "Comes from a wrestling family in Georgia and started refereeing for the Atlanta office in the late '80s. He's WCW's go-to official for big matches on TBS. He's had his share of controversial counts."], ["Randy Anderson", "A Georgia native who worked his way up through the WCW ring crew. He's a fan favorite with the Southern crowds and fast with a count. He works the tapings and the house show loops."], ["Mike Atkins", "A Mid-Atlantic area official who came to WCW from the Carolinas circuit. He's careful with the rules and calm under pressure. He mostly works the undercard."], ["Tommy Young", "The longtime senior referee of the Mid-Atlantic and NWA rings, who worked many of the great Flair title matches of the '80s. He's a veteran's veteran, and the boys trust him with a long match. He's slowed down after years of bumps, so he works a lighter schedule now."], ["Jimmy Jett", "One of the newest officials on the WCW roster, hired out of the Georgia independents. He's learning the job on the house show loop. To establish: his background before WCW."]], "uswa": [["Jerry Calhoun", "A fixture at the Mid-South Coliseum on Monday nights. He's seen every Lawler feud from inside the ring. He's the USWA's senior official in Memphis."], ["Tony Faulk", "A Memphis referee who works the Tennessee loop all week. He's known for getting in the middle of brawls and getting knocked down for his trouble. The Memphis fans know him by sight."], ["Mike Sparks", "A young referee from the Tennessee independents who joined the USWA crew. He's quick, fit and willing to take a bump when the finish calls for it. He mostly works the Dallas and Texas shows."], ["Bill Rush", "A veteran Tennessee official who has refereed in the territory for years. He works the smaller towns on the loop. He's dependable and never late to the building."], ["Downtown Bruno", "A Memphis character who has been a manager, a referee and everything in between. He's hard to take seriously in the stripes, and the fans never let him forget his past. To establish: how this squares with Harvey Wippleman in the WWF, since they're the same man in real life."], ["Ron Sexton", "A Tennessee-based official who works the USWA's Kentucky and Tennessee towns. He's a solid, quiet referee. He's rarely part of the story."], ["Paul Neighbors", "A Memphis area veteran who has refereed in the territory since the Jerry Jarrett days. He works the studio show and the Coliseum. He's one of the most respected officials in the building."]], "njpw": [["Tiger Hattori", "A former amateur wrestler who spent years in the United States before becoming New Japan's senior referee. He works the IWGP title matches and the biggest nights at Sumo Hall. He speaks English, so he's the go-to official for matches with foreign wrestlers."], ["Mr. Takahashi", "A New Japan office man who has refereed for years. He's known as the referee of choice for the company's big domestic matches. He also helps run the foreign talent."], ["Kuniaki Kobashi", "A New Japan referee who works the undercard and the Young Lions' matches. He came up through the company's office staff. To establish: his background before he joined the crew."], ["Red Shoes Unno", "A young referee recognized by his red shoes, who came up through the New Japan office. He's still learning and mostly works the opening matches. The office sees him as a referee for the long haul."], ["Daikokubo Benkei", "A big man who handles New Japan's brawls and the matches most likely to spill to the floor. He came out of the company's dojo. To establish: his background before he joined the crew."]], "ajpw": [["Joe Higuchi", "A former wrestler who has been All Japan's senior referee since the company opened in 1972. He refs the Triple Crown matches and the main events at Budokan. He's taken his share of bumps from the gaijin over the years."], ["Kyohei Wada", "Giant Baba's longtime referee and one of the hardest workers on the crew. He works every night of every tour. Many see him as Higuchi's successor as senior referee."], ["Mitsu Matsune", "The newest member of the All Japan crew. He works the undercard and the young boys' matches. To establish: his background before he joined the crew."]], "cmll": [["Pepe \"Tropicasas\" Casas", "A former luchador and the patriarch of the Casas family, the father of Negro Casas. He knows every trick in the book because he used most of them himself. He works the técnico side of the big Arena México cards."], ["El Tirantes sr.", "Arena México's most famous rudo referee, named for the suspenders he wears. He counts fast for the rudos and slow for the técnicos, and the fans love to hate him. He's worked many of CMLL's biggest mask and hair matches."], ["Baby Richard", "A young CMLL referee who works the undercard, the minis and the women's matches. He's known for his energy in the ring. To establish: his background before he joined the crew."]], "fmw": [["Ted Tanabe", "A young referee from Tokyo's independent scene who works FMW's undercard. He's a fan of lucha libre and takes a bump when the match calls for it. To establish: his future outside FMW."], ["Go Ito", "A former amateur wrestler who joined FMW as ring crew in its first year. He works the tag matches and the martial arts bouts. He's known for trying to get between the brawlers when the fight spills outside."], ["Masao Kurosawa", "A former judo instructor Onita brought in when FMW still ran martial-arts bouts. He's the head referee and works the main events and the death matches. Pogo is said to be the only man in the company who won't lay a hand on him."], ["Kenji Otake", "A veteran of the Tokyo independent scene who joined FMW in its first year. He's the senior referee behind Kurosawa. He's known for being slow to count when the barbed wire comes out."], ["Hiroshi Tamura", "Works FMW's undercard and the women's matches. He calls most of Megumi Kudo's and Combat Toyoda's matches. He's the women's division's favorite official."]], "gwf": [["Sam Esposito", "A Texas official who came to the GWF from the Dallas independents. He's the company's head referee for the ESPN tapings. To establish: his background before the GWF."], ["Bronco Lubich", "A Texas wrestling legend who refereed the Von Erich wars at the Sportatorium. He's the most experienced official in the building, with decades in Dallas rings. Having him back at the Global Dome gives the GWF instant credibility with the Dallas fans."], ["David Manning", "A Dallas-area referee who worked the World Class years at the Sportatorium. He's steady and knows the building inside out. He's one of the GWF's first-string officials."], ["Rick Hazzard", "A Texas independent referee hired for the GWF's Friday tapings. He works the undercard and the dark matches. To establish: his background before the GWF."]], "asw": [["Dennis Ashworth", "The head referee at All Star Wrestling, a former amateur from Lancashire who has refereed in British rings since the 1960s. He worked the old ITV shows on Saturday afternoons. He's strict on the rounds and the public warnings."], ["Colin Pryce", "A Welsh referee who works the holiday camps and seaside halls on the summer tour. He's quick to give a public warning. Big Daddy and Giant Haystacks both know him well."], ["Ray Pendleton", "A Midlands official who came to All Star from the independent halls. He works the undercard and the heavy-middleweights. He's patient with the young lads coming up."], ["Les Hartley", "A former wrestler from Yorkshire who took up the referee's shirt after his knees gave out. He works the tag matches and the tour's smaller towns. He's known to give a villain a stern finger-wag he'll remember."]], "twa": [["Frank Carbone", "Tri-State's head referee, a South Philadelphia native who has worked the city's halls for years. He works the main events at the Philadelphia shows. He's known for standing his ground when the fans start throwing things."], ["Joe DiNardo", "A Philadelphia-area referee who works Tri-State's tag matches. He's quick to call for the bell when a brawl gets out of hand. The Philadelphia fans think he's too strict."], ["Rich Kowalczyk", "A Delaware Valley official who came to Tri-State from the New Jersey independents. He works the undercard and the women's matches. He's steady and never the story."], ["Tony Mancuso", "The youngest referee on the Tri-State crew, a former ring crew member who earned his stripes. He works the opening matches and the spot shows. He's not afraid to take a bump."]]};

// Tag teams and stables as they're written on cards -> roster names. The Talent File credits each member.
const TEAMS = {"The Ebony Experience": ["Booker T", "Stevie Ray"], "Ebony Experience": ["Booker T", "Stevie Ray"], "The Cartel": ["Scott Anthony", "Makhan Singh"], "Walker & Simpson": ["Chris Walker", "Steve Simpson"], "Young Pistols": ["Steve Armstrong", "Tracy Smothers"], "Bruise Brothers": ["Don Harris", "Ron Harris"], "Killer Bees": ["B. Brian Blair", "Jim Brunzell"], "Fabulous Freebirds": ["Michael Hayes", "Jimmy Garvin"], "Freebirds": ["Michael Hayes", "Jimmy Garvin"], "York Foundation": ["Terry Taylor", "Richard Morton"], "Rock 'n' Roll Express": ["Robert Gibson", "Richard Morton"], "Can-Am Express": ["Doug Furnas", "Dan Kroffat"], "British Bulldogs": ["Davey Boy Smith", "Dynamite Kid"], "Fantastics": ["Bobby Fulton", "Tommy Rogers"], "Miracle Violence Connection": ["Steve Williams", "Terry Gordy"], "Miracle Violence": ["Steve Williams", "Terry Gordy"], "MVC": ["Steve Williams", "Terry Gordy"], "Malenkos": ["Dean Malenko", "Joe Malenko"], "Los Brazos": ["Brazo De Oro", "Brazo De Plata", "El Brazo"], "Los Infernales": ["Satánico", "MS-1"], "Orient Express": ["Kato", "Tanaka"], "Power & Glory": ["Hercules", "Paul Roma"], "Rockers": ["Shawn Michaels", "Marty Jannetty"], "The Rockers": ["Shawn Michaels", "Marty Jannetty"], "Money Inc.": ["Ted DiBiase", "Irwin R. Schyster"], "Nasty Boys": ["Brian Knobbs", "Jerry Sags"], "Bushwhackers": ["Bushwhacker Butch", "Bushwhacker Luke"], "Beverly Brothers": ["Beau Beverly", "Blake Beverly"], "High Energy": ["Owen Hart", "Koko B. Ware"], "Legion of Doom": ["Road Warrior Hawk", "Road Warrior Animal"], "LOD": ["Road Warrior Hawk", "Road Warrior Animal"], "Demolition": ["Ax", "Smash"], "The Samoans": ["Samu", "Kokina"], "Samoans": ["Samu", "Kokina"], "Nightmares": ["Nightmare Danny Davis", "Nightmare Ken Wayne"], "The Nightmares": ["Nightmare Danny Davis", "Nightmare Ken Wayne"], "Moondogs": ["Moondog Spot", "Moondog Rex"], "Calculated Force": ["Scott Steiner", "Tully Blanchard"], "Memphis Mafia": ["Dirty White Boy", "Rex King"], "IRS": ["Irwin R. Schyster"], "DWB": ["Dirty White Boy"], "Sid": ["Sid Justice"], "Steiner Brothers": ["Rick Steiner", "Scott Steiner"], "Von Erich Brothers": ["Kerry Von Erich", "Kevin Von Erich"], "Dirty White Boys": ["Dirty White Boy"], "New Kids": ["Brian Christopher", "Tony Williams"], "Los Intocables": ["Jaque Mate", "Masakre", "Pierroth Jr"], "Intocables": ["Jaque Mate", "Masakre", "Pierroth Jr"], "Los Guerreros": ["Chavo Guerrero", "Eddie Guerrero", "Fuerza Guerrera"], "Hermanos Dinamita": ["Cien Caras", "Máscara Año 2000", "Universo 2000"], "Los Hermanos Dinamita": ["Cien Caras", "Máscara Año 2000", "Universo 2000"], "Super Generation": ["Mitsuharu Misawa", "Kenta Kobashi"], "Bulldogs": ["Davey Boy Smith", "Dynamite Kid"], "Islanders": ["Haku", "Tama"], "Texas Bunch": ["Eric Embry"], "DDP": ["Diamond Dallas Page"], "OMG": ["One Man Gang"], "Warrior": ["The Ultimate Warrior"]};

// Named enhancement talent who work the cards but aren't on any roster: [name, promotion, note]. Each gets a Talent File.
// (People who left a promotion, and anyone on a pay scale, get one automatically from P[k].departures and CONTRACTS.)
const TALENT_EXTRA = [["Johnny Rich", "uswa", "Enhancement talent, $15 a TV appearance"], ["Jan Vang", "uswa", "Enhancement talent, $15 a TV appearance"], ["Jody Burt", "uswa", "Enhancement talent, $15 a TV appearance"], ["Jos LeDuc", "uswa", "Enhancement talent, $15 a TV appearance"], ["Les Thornton", "uswa", "Enhancement talent"], ["Lino Ingram", "uswa", "Enhancement talent"], ["Dana McKinney", "wcw", "Enhancement talent"], ["Duke Myers", "wcw", "Enhancement talent"], ["Eli the Eliminator", "wcw", "Enhancement talent"], ["Duane Gill", "wcw", "Enhancement talent"], ["Dong Phillips", "wwf", "Enhancement talent"], ["Elisha McGuire", "wwf", "Enhancement talent"], ["Lindsay Snyder", "wwf", "Enhancement talent"], ["Edward James", "wwf", "Enhancement talent"], ["Corey Sweet", "wwf", "Enhancement talent"], ["Dick Osborne", "wwf", "Enhancement talent"], ["Willard Moody", "wwf", "Enhancement talent"]];

// Free agents: people in the TNM database who aren't signed anywhere yet: [name, note]. Each gets a Talent File
// tagged FA; once he's on a roster (or in TALENT_EXTRA) the file follows him there and his line here can go (Sean, 2026-11-30).
const FREE_AGENTS = [["Todd Champion", "Last seen in WCW, where he teamed with Firebreaker Chip as the Patriots"], ["Firebreaker Chip", "Last seen in WCW, where he teamed with Todd Champion as the Patriots. A working firefighter"], ["Mike Graham", "Florida veteran, son of Eddie Graham"], ["Tom Nash", "Florida-trained heavyweight; teams with David Heath"], ["David Heath", "Young Florida heavyweight; teams with Tom Nash"], ["Tatsutoshi Goto", "Japanese heavyweight, formerly of New Japan"], ["Masanobu Kurisu", "Veteran heavyweight on the Japanese independents"], ["Black Cat", "Mexican-born veteran and New Japan dojo coach"], ["Kantaro Hoshino", "New Japan veteran, one of the Yamaha Brothers with Kotetsu Yamamoto"], ["Porkchop Cash", "Veteran Southern journeyman"], ["Dusty Wolfe", "Enhancement talent on WWF television"], ["Salomon Grundy", "Independent heavyweight"], ["Vic Steamboat", "Ricky Steamboat's younger brother"], ["Reno Riggins", "Enhancement talent on WWF and WCW television"], ["Bull Pain", "Independent brawler"], ["Steven Dane", "Texas independents"], ["Chaz", "Houston prelim babyface on the Texas independents"], ["Mark Youngblood", "Texas veteran, brother of Chris and the late Jay Youngblood"], ["Rip Morgan", "New Zealander; teamed with Jack Victory as the New Zealand Militia in WCW"], ["Fire Cat", "Texas independents"], ["Skip Young", "Veteran of World Class in Dallas, once Sweet Brown Sugar"], ["The Cuban Assassin", "Veteran heel of Florida, Calgary and the Carolinas"], ["D.C. Drake", "Independent heavyweight"], ["Larry Winters", "Philadelphia-area veteran"], ["Tony Stetson", "Northeast independents"], ["Rockin' Rebel", "Pennsylvania independents"], ["Crybaby Waldo", "Northeast independents"], ["Jimmy Jannetty", "Northeast independents"], ["Takayuki Iizuka", "New Japan heavyweight"], ["Mighty Inoue", "All Japan veteran junior heavyweight"], ["Motoshi Okuma", "All Japan veteran"], ["Isamu Teranishi", "Veteran Japanese junior heavyweight"], ["Mitsuo Momota", "All Japan veteran, son of Rikidozan"], ["Brad Rheingans", "Former Olympic Greco-Roman wrestler; runs a training school in Minnesota"], ["Frank Anderson", "Independent heavyweight"], ["The Masked Turtle", "Masked independent"], ["Mascara Sagrada", "Mexican técnico"], ["Ringo Mendoza", "Veteran Mexican técnico"], ["Kung Fu", "Veteran Mexican técnico"], ["Super Astro", "Mexican técnico, a UWA favourite"], ["Huracan Sevilla", "Mexican técnico"], ["El Egipcio", "Mexican rudo"], ["Mano Negra", "Veteran Mexican rudo"], ["Ciclon Ramirez", "Mexican técnico"], ["Javier Llanes", "Mexican rudo"], ["Gran Markus Jr.", "Mexican rudo"], ["La Fiera", "Veteran Mexican rudo"], ["El Fabuloso Blondy", "Mexican rudo"], ["Fatu", "Samoan; teamed with Samu as the Samoan Swat Team in WCW"], ["Billy Gunn", "Young heavyweight, two years in the business"], ["Bob Holly", "Alabama independents"], ["Duke Droese", "Not yet a pro"], ["Jinsei Shinzaki", "Not yet a pro"], ["Ahmed Johnson", "Texas independents; former college football player"], ["Nailz", "Former AWA heavyweight, then Kevin Kelly"], ["Damien DeMento", "Northeast independents"], ["Erik Watts", "Bill Watts' son; not yet a pro"], ["Maxx Payne", "Big heavyweight; tours Japan"], ["Ice Train", "Not yet a pro"], ["Craig Pittman", "U.S. Marine; not yet a pro"], ["Charlie Norris", "Not yet a pro"], ["Alex Wright", "German teenager, training under his father Steve Wright"], ["Billy Kidman", "High school student; not yet a pro"], ["The Renegade", "Not yet a pro"], ["The Giant", "College basketball player; not yet a pro"], ["The Tazmaniac", "New York and Tri-State independents"], ["Stevie Richards", "Not yet a pro"], ["911", "Not yet a pro"], ["John Kronus", "Not yet a pro"], ["Big Dick Dudley", "Not yet a pro"], ["D-Von Dudley", "Training in New York"], ["Tom Brandi", "Northeast independents"], ["Scott Putski", "Ivan Putski's son"], ["Jimmy Jack Funk", "Former WWF 'Funk brother'"], ["Manabu Nakanishi", "Amateur wrestler on Japan's national team; not yet a pro"], ["Yuji Nagata", "Amateur wrestler; not yet a pro"], ["Shinjiro Otani", "Not yet a pro"], ["Koji Kanemoto", "New Japan young lion"], ["Tatsuhito Takaiwa", "Not yet a pro"], ["Great Sasuke", "Working in Mexico as Masa Michinoku"], ["Gedo", "Japanese independents"], ["Jado", "Japanese independents"], ["Jun Akiyama", "Not yet a pro"], ["Takao Omori", "Not yet a pro"], ["Jun Izumida", "Sumo wrestler; not yet a pro"], ["Tamon Honda", "Olympic amateur wrestler; not yet a pro"], ["Kentaro Shiga", "Teenager; not yet a pro"], ["Tetsuhiro Kuroda", "Not yet a pro"], ["Rey Misterio Jr.", "Teenager on the Tijuana independents, nephew of Rey Misterio"], ["La Parka", "Mexican independents, not yet under the La Parka mask"], ["Heavy Metal", "Mexican independents"], ["Latin Lover", "Not yet a pro"], ["Hector Garza", "Young Mexican técnico"], ["Shocker", "Not yet a pro"], ["Ultimo Guerrero", "Not yet a pro"], ["Dr. Wagner Jr.", "Second-generation Mexican rudo, son of Dr. Wagner"], ["Canek", "The UWA's top star"], ["Hijo del Perro Aguayo", "Perro Aguayo's son; not yet a pro"], ["Villano III", "Mexican rudo, the best known of the Villano brothers"], ["Villano IV", "Mexican rudo, one of the Villano brothers"], ["Villano V", "Mexican rudo, one of the Villano brothers"], ["Negro Navarro", "Veteran Mexican mat wrestler"], ["El Supremo", "Mexican rudo"], ["Herodes", "Veteran Mexican rudo"], ["Anibal", "Veteran masked Mexican star"], ["Solar I", "Mexican técnico"], ["Super Muneco", "Mexican técnico"], ["Marty Jones", "British veteran"], ["Drew McDonald", "Scottish heavyweight"], ["The Handsome Stranger", "Masked newcomer who hands roses to the ladies"]];

// Talent File: one file per wrestler, shown at #file (the first one is also the front-page spotlight).
// "match" is a pattern that finds the wrestler in match listings (include tag-team and trio names).
// "earn" is the name used in the Talent Earnings tracker; career earnings come from there and add up month to month.
// These are the hand-written spotlight files. Every other rostered wrestler gets a file automatically (tools/talent_engine.js),
// and records are worked out from the results; "record" here overrides the computed one if set.
const TALENT_FILES = [
 {"slug": "eddie-guerrero", "name": "Eddie Guerrero", "match": "Eddie(?! Gilbert)|Los Guerreros", "earn": "Eddie Guerrero", "record": "9–0", "since": "1991-07-03", "blurb": "Still unbeaten in two countries. Eddie is 7–0 in CMLL with Chavo and Fuerza, including a ****1/2 Tercias semifinal win over Atlantis, Ángel Azteca and Rayo de Jalisco Jr., and 2–0 on USWA's Worldwide, where he beat the Spellbinder at ****1/4 in Jonesboro."},
 {"slug": "jushin-liger", "name": "Jushin Liger", "match": "Liger", "earn": "Jushin Liger", "record": "11–3–1", "since": "1991-07-04", "blurb": "Three promotions, one month. Liger holds the IWGP Junior title in New Japan, pinned Último Dragón in CMLL, and went 1–2 with Brian Pillman in WCW: the rubber match in Inglewood 7/23 went to Pillman at ***3/4, and they shook hands. Now the flight home to defend against El Samurai at Sumo Hall 7/30."},
 {"slug": "rick-rude", "name": "Rick Rude", "match": "Rick Rude|\\bRude\\b(?! Awakening)", "earn": "Rick Rude", "record": "5–5", "since": "1991-07-01", "blurb": "The new WCW U.S. Champion. Rude ended Sting's reign in a 27-minute war in Charleston, WV (****3/4) with Paul E. in his corner, beat Doug Furnas in Sapporo with the belt over his shoulder (****), then lost the Inglewood tag with Eaton to Windham & Steiner and laid Windham out after the bell. Budokan and Johnny Ace are next."},
 {"slug": "brian-pillman", "name": "Brian Pillman", "match": "Pillman", "earn": "Brian Pillman", "record": "7–4", "since": "1991-07-04", "blurb": "Flyin' Brian opened July on New Japan's tour, then came home to trade wins with Jushin Liger and won the rubber match in Inglewood 7/23 with a springboard clothesline (***3/4). Now it's Paul E.'s crew: Pillman beat Bobby Eaton by DQ at the San Diego taping 7/24 when Paul E. broke up the count, then lost the rematch in San Bernardino 7/25 to the Alabama Jam after Paul E. came off the apron again (***1/4). The series is 1-1, and the telephone decided both."},
 {"slug": "stan-hansen", "name": "Stan Hansen", "match": "Hansen", "earn": "Stan Hansen", "record": "4–3–1", "since": "1991-07-01", "blurb": "Working the USWA and All Japan at once with Dan Spivey. Misawa pinned him with the Tiger Driver in Sapporo 7/21; two nights later in Yokohama he pinned Akira Taue with the lariat and flattened Jumbo Tsuruta after the bell. One-on-one in a sold-out Osaka 7/25, Jumbo beat him clean with the backdrop driver (***, 18:20), and Hansen walked to the back holding his neck."},
 {"slug": "sting", "name": "Sting", "match": "Sting", "earn": "Sting", "record": "7–3", "since": "1991-07-05", "blurb": "Sting's last month in WCW. He beat Big Van Vader in a five-star main event in Salisbury, then lost the U.S. Title to Rick Rude in Charleston, WV on 7/19, his final WCW date. He's bound for New Japan full-time, with the Tokyo Dome on 1/4/92."}
];
const SPOTLIGHT = TALENT_FILES[0];

// Headline ticker: newest first. The site shows at most 15, keeping every promotion's newest.
const TICKER = [
 [
  "<b>CMLL</b> Verano: Konnan shaves Vampiro, Guerreros crowned first World Trios Champions at Verano",
  "cmll-verano-konnan-shaves-vampiro-0726"
 ],
 [
  "<b>WWF</b> Cow Palace: Hogan takes the flag from Slaughter before 6,200; Tito beats the Mountie on a restart, ****1/4",
  "wwf-hogan-flag-sf-0726"
 ],
 [
  "<b>WCW</b> Oakland: Koloff keeps the gold by DQ, then Luger lays him out with the belt; Zbyszko hands Zenk his first loss",
  "wcw-koloff-keeps-gold-oakland-0726"
 ],
 [
  "<b>WCW</b> WorldWide debuts with Chris Cruise and Eric Bischoff; Windham superplexes Zbyszko",
  "wcw-worldwide-ep1-0726"
 ],
 [
  "<b>FMW</b> Tokuyama: Toyoda keeps the WWA Women's title over Kudo, ****1/4; Goto and Pogo whip Onita with a strap",
  "fmw-toyoda-breaks-kudo-0726"
 ],
 [
  "<b>GWF</b> Dallas: the Global Dome opens before 3,060; Red Zone premieres Sunday, ESPN Monday",
  "gwf-global-dome-opens-0726"
 ],
 [
  "<b>ASW</b> Blackpool: All Star returns to the Tower Circus for the tag title tournament 11/16. Tickets on sale",
  "asw-tower-returns-0727"
 ],
 [
  "<b>AJPW</b> Osaka: Super Generation beat MVC; Williams lays Jumbo out on the Triple Crown belts two nights before the Budokan",
  "ajpw-super-generation-beat-mvc-0725"
 ],
 [
  "<b>WWF</b> Amarillo: Boss Man hurts his knee and is out until SummerSlam; the Rockers steal the show",
  "wwf-observer-amarillo-0725"
 ],
 [
  "<b>WCW</b> San Bernardino: Windham superplexes Muta; Eaton evens it with Pillman on another Paul E. run-in",
  "wcw-windham-superplexes-muta-0725"
 ],
 [
  "<b>WCW</b> San Diego: Simmons saves Koloff from Race and Luger after the champion keeps the title by DQ over Mr. Hughes",
  "wcw-simmons-saves-koloff-0724"
 ],
 [
  "<b>CMLL</b> El Toreo: Vampiro pins Konnan twice two nights before Title vs. Hair; Cien Caras walks out before the main",
  "cmll-vampiro-twice-0724"
 ],
 [
  "<b>USWA</b> Evansville: Spivey joins Ellering on the first Mid-South Showcase; Condrey leaves with the Nightmares",
  "uswa-showcase-opens-0724"
 ],
 [
  "<b>ASW</b> Prestatyn: Haystacks pins Big Daddy and keeps the British title; Kendo Nagasaki debuts",
  "asw-haystacks-flattens-big-daddy-0724"
 ],
 [
  "<b>WCW</b> Inglewood: Pillman beats Liger to win the series; Koloff and Luger go to a double count-out before 10,400",
  "wcw-no-winner-inglewood-0723"
 ],
 [
  "<b>NJPW</b> Sendai: Mutoh makes Inoki tap to the STF; Inoki accepts him for Sumo Hall",
  "njpw-mutoh-taps-inoki-0722"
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
 /* NJPW (Sean, 2026-11-29): magazines and Young Lion dojo fees. Amounts are Claude's estimates; programs are logged show by show in FINANCE.njpw.other. */
 {p:"njpw",stream:"Programs & magazines",amt:8000,note:"Magazine rights: photo and editorial access for Weekly Pro Wrestling and Weekly Gong, plus the New Japan fan club bulletin (estimate)"},
 {p:"njpw",stream:"Tuition",amt:2000,note:"New Japan Dojo fees: Young Lions pay $500 a month for room, board and training (Tenzan, Kojima, Nishimura, Ohara; estimate)"},
 /* CMLL (Sean, 2026-11-29): magazines; programs are logged show by show in FINANCE.cmll.other. Claude's estimate. */
 {p:"cmll",stream:"Programs & magazines",amt:3000,note:"Magazine rights: photo and editorial access for Box y Lucha and Lucha Libre, plus CMLL's posters and photo cards sold at newsstands (estimate)"},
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
const FRONT = {
 "asOf": "1991-07-27",
 "lead": {
  "p": "cmll",
  "kicker": "CMLL · Verano de Escándalo · July 26",
  "id": "cmll-verano-konnan-shaves-vampiro-0726",
  "title": "Konnan Keeps His Gold, and Vampiro Loses His Hair",
  "dek": "A sellout at Arena México: Konnan made Vampiro submit and shaved him, the Guerreros became the first CMLL World Trios Champions, and Toshiyo Yamada shaved La Diabólica.",
  "paras": [
   "Two nights after Vampiro pinned him twice at El Toreo, Konnan made him submit to the Tequila Sunrise at 26:34 of the Verano de Escándalo main event and kept the National Heavyweight title. The commission held Vampiro in the barber's chair while Konnan made the first cut, and Vampiro walked out bald, carrying his own hair over his head, to something close to applause. Earlier, Eddie, Chavo and Fuerza Guerrera beat El Hijo del Santo, Volador and Último Dragón in straight falls in 30:16 to become the first CMLL World Trios Champions, Chavo taking both falls, and Toshiyo Yamada beat La Diabólica 2-1 and cut her hair herself.",
   "It was the best night CMLL has had all summer: 16,200, a sellout, at a $12 average for $194,400, plus $36,450 in merchandise and $18,250 from Llantas Centauro and Cerveza Montealto on the night. Televisa airs it Sunday. What Vampiro does after the haircut is the open question, and Masakre tore Octagón's mask to beat him, which points straight at the August mask match. The Coliseo is Saturday, where Cien Caras is expected back."
  ]
 },
 "rest": [
  [
   "wwf",
   "WWF · San Francisco",
   "wwf-hogan-flag-sf-0726",
   "Hogan Takes the Flag, and Tito Gets His Win Back",
   "Hogan beat Slaughter in a Flag Match before 6,200 at the Cow Palace. Tito beat the Mountie at ****1/4 after the referee threw out the megaphone pin and restarted it."
  ],
  [
   "wcw",
   "WCW · Oakland",
   "wcw-koloff-keeps-gold-oakland-0726",
   "Koloff Keeps the Gold, but Race Keeps Coming",
   "Koloff beat Luger by DQ when Race and Hughes hit the ring, and Luger laid him out with the belt anyway. Zbyszko ended Zenk's unbeaten run."
  ],
  [
   "fmw",
   "FMW · Tokuyama",
   "fmw-toyoda-breaks-kudo-0726",
   "Toyoda Breaks Kudo",
   "Combat Toyoda kept the WWA Women's title with an abdominal stretch at ****1/4. Goto and Pogo beat Onita and Sabu and whipped Onita with a strap."
  ],
  [
   "gwf",
   "GWF · Dallas",
   "gwf-global-dome-opens-0726",
   "The Global Dome Opens",
   "3,060 saw the GWF's first night at the Sportatorium. Red Zone premieres Sunday, ESPN starts Monday."
  ]
 ],
 "backstage": [
  [
   "wwf",
   "WWF · Backstage",
   "wwf-observer-sf-0726",
   "San Francisco: Hogan Can't Half-Fill the Cow Palace",
   "A Hogan main event drew 6,200 in a building that holds close to 13,000. Tito keeps having the best match on the card from the middle of it."
  ],
  [
   "cmll",
   "CMLL · Backstage",
   "cmll-observer-verano-0726",
   "Verano: Sold Out, Shaved and Crowned",
   "The biggest crowd of the summer and $21,250 in sponsorship on one card for a company that had none a week ago."
  ],
  [
   "wcw",
   "WCW · Backstage",
   "wcw-observer-oakland-0726",
   "Oakland: Koloff-Luger, Night Four",
   "$72,300 and another DQ finish. Robert Gibson hurt his knee and is out until Roanoke 8/11."
  ],
  [
   "wcw",
   "WCW · TV",
   "wcw-observer-worldwide-ep1",
   "WorldWide Ep. 1: A New Voice for Syndication",
   "Chris Cruise and Eric Bischoff take over the syndicated hour."
  ],
  [
   "fmw",
   "FMW · Backstage",
   "fmw-observer-tokuyama-0726",
   "Tokuyama: Toyoda Gives Notice",
   "The women's champion told the office she was leaving. FMW doubled her pay to keep her."
  ],
  [
   "gwf",
   "GWF · Backstage",
   "gwf-observer-dallas-0726",
   "The Global Dome Opens",
   "A $7 ticket filled 68 percent of the building. The USWA has moved its Dallas Fridays across town."
  ],
  [
   "ajpw",
   "AJPW · Backstage",
   "ajpw-observer-osaka-0725",
   "Osaka: A Sellout, a Classic and the Angle of the Tour",
   "$210,000 is the best gate of the tour, and the Budokan is expected to sell out too."
  ],
  [
   "asw",
   "ASW · News",
   "asw-tower-returns-0727",
   "All Star Returns to the Tower",
   "The Blackpool tag title tournament 11/16 is at the Tower Circus, 2,000 seats."
  ]
 ],
 "breaking": [
  [
   "cmll-verano-konnan-shaves-vampiro-0726",
   "Vampiro shaved, Guerreros crowned",
   "Konnan kept his title and shaved Vampiro at a sold-out Verano de Escándalo; Eddie, Chavo and Fuerza are the first CMLL World Trios Champions."
  ],
  [
   "fmw-observer-tokuyama-0726",
   "Toyoda stays at double pay",
   "FMW's women's champion gave notice this week. The office doubled her money to keep her."
  ]
 ],
 "desk": [
  "<b>Vampiro after the haircut:</b> the crowd cheered him on the way out. Turn, rematch or something else is To establish.",
  "<b>Octagón vs. Masakre:</b> Masakre tore the mask to beat Octagón at Verano. Arena Mexico Street Fight 8/16, then the mask match.",
  "<b>Koloff vs. Luger:</b> Luger laid the champion out with the belt in Oakland. Race's help keeps costing Luger the title.",
  "<b>Zbyszko and Paul E.:</b> Zbyszko took Paul E.'s help to beat Zenk, then lost to Windham on WorldWide.",
  "<b>Combat Toyoda</b> stays in FMW at double pay. <b>Onita vs. Pogo</b> after the strap whipping in Tokuyama.",
  "<b>Jumbo vs. Williams</b> for the Triple Crown at the Budokan 7/27, after Williams laid Jumbo out on the belts in Osaka. Williams is still unpinned on the tour.",
  "<b>Misawa vs. Abdullah,</b> Texas Death, Budokan 7/27, after the fork attack on Rusher Kimura. <b>Super Generation</b> beat MVC clean in Osaka; their title shot comes in the fall.",
  "<b>Big Boss Man</b> is out until SummerSlam with the knee. Who partners Hogan in Chicago and Hartford, and is the Jailhouse Match still on?",
  "<b>Cien Caras</b> walked out before the El Toreo main event. Why, and where he turns up next, is To establish.",
  "<b>Simmons vs. Race's men:</b> Simmons wants Hughes and Luger. What he asks for next is the next step.",
  "<b>Haystacks vs. Big Daddy:</b> Big Daddy wants a rematch. Big Daddy & Parsons vs. Haystacks & Albright at Minehead 7/31.",
  "<b>Backlund vs. Nagasaki:</b> Nagasaki debuted and stared Backlund down in the corridor.",
  "<b>Ellering's group:</b> Spivey is in with Andre and Jamie. Will Stan Hansen \"think about it\"?",
  "<b>Rude vs. Windham:</b> Rude laid Windham out with the U.S. belt after the Inglewood tag; Rude is in Japan for Budokan 7/27.",
  "<b>Mutoh vs. Inoki</b> at Sumo Hall 7/30, after Mutoh made Inoki tap in Sendai.",
  "<b>Onita vs. Pogo:</b> Kochi went *****1/4. Where and how the blow-off happens is To establish.",
  "<b>Animal's elbow:</b> LOD kept the tag titles in Toronto, but Animal is out about a card. Chicago 7/27 and the SummerSlam tag plans need checking.",
  "<b>Sid</b> watched Hogan beat the Warlord from Wippleman's corner. Hogan vs. Sid at SummerSlam?",
  "<b>Arn & Zbyszko:</b> Paul E. made his pitch. Arn is listening; Zbyszko wants to know his cut.",
  "<b>Blue Panther</b> made El Dandy submit non-title in Puebla. When does he get the Light Heavyweight title shot?",
  "<b>Ric Flair</b> has no USWA date after his Dallas win, and the Texas Outlaws want him.",
  "<b>SummerSlam vs. the Omni:</b> WWF and WCW go head to head again on 8/25."
 ]
};
