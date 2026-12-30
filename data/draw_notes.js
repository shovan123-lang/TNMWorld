/* TNM World Wrestling Report: Draw Index write-ups, one edition per World Clock advance.
   Shown on the Draw Index page (#draws): the newest edition dated on or before the world date.
   Written by hand in the Report's voice, kayfabe only. Each item: n (the wrestler's name as on his Talent File),
   title, text. Sections: rise (on the rise), cool (cooling off / lower than the name), watch (ones to watch).
   The numbers on the page (ranks, parts, risers and fallers) come from data/draws.js on their own. */
const DRAW_NOTES = {
  "1991-08-19": {
   "title": "Shawn Michaels Takes Over, and Negro Casas Is Coming",
   "dek": "Michaels moves up to number one in a week when most of the top 10 traded places by a point or two. Negro Casas won a title and goes from 13th to third. All Japan opened its tour with two sellouts, and four of its men made big jumps.",
   "paras": [
    "Shawn Michaels leads the Draw Index at 91.0, up from second. Keiji Mutoh is right behind him at 89.4. Mutoh didn't lose any ground. New Japan was simply off all week, and Michaels was on television Monday and Sunday and in front of 6,000 people in Landover. His partner, Marty Jannetty, is 11th.",
    "The bigger news is third place. Negro Casas is at 87.9 after winning the vacant Mexican National Lightweight title at Arena México on Saturday, and Konnan is fourth at 87.7. That puts two men from Mexico in the top five. Saturday drew 10,500, Friday drew 14,000, and Monterrey drew 8,000, and Casas was on all three cards. In Tokyo, All Japan sold out Korakuen Hall on Saturday and Sunday, and Jumbo Tsuruta, Kenta Kobashi and Mitsuharu Misawa all moved up more than 30 places."
   ],
   "rise": [
    {
     "n": "Negro Casas",
     "title": "A title and three big houses",
     "text": "Casas pinned Fuerza Guerrera with La Casita to win the vacant National Lightweight title (****1/4). He won all four of his matches this week, and three of them were in front of 8,000 or more. He's up 10 places."
    },
    {
     "n": "Masao Inoue",
     "title": "The biggest jump of the week",
     "text": "Inoue lost the main event Saturday when Jumbo pinned him, and won the opener on Sunday with a roll-up. Two full houses at Korakuen Hall and two nights on Nippon TV took him from 202nd to 74th."
    },
    {
     "n": "Jumbo Tsuruta",
     "title": "Champion on both nights",
     "text": "Jumbo won the main event Saturday and kept the Triple Crown from Steve Williams on Sunday (****1/4). He was 93rd while All Japan was between tours. He's 48th now."
    },
    {
     "n": "Rick Martel",
     "title": "Best week, worst ending",
     "text": "Martel main-evented the Montreal Forum on Friday and went ***3/4 with Tito Santana in Landover on Saturday. He's up from 86th to 38th, and he won't be there long. He tore his quadriceps in that match and is out until November 23."
    },
    {
     "n": "Dino Bravo",
     "title": "Montreal loves him, and it counts",
     "text": "Bravo beat Martel in the main event in front of 6,500 at the Forum. The match was one star, but the crowd was with him the whole way. He goes from 116th to 53rd."
    }
   ],
   "cool": [
    {
     "n": "Satanico",
     "title": "Two wins and a bad week",
     "text": "Satánico won in Acapulco and made Black Magic give up in Saturday's main event. The matches were *1/2 and **1/4, though, and the ***** six-man that put him in the top five is ten days old now. He goes from fourth to 18th."
    },
    {
     "n": "One Man Gang",
     "title": "Standing in the aisle",
     "text": "He was on two WCW shows this weekend and spent both of them watching the Bruise Brothers. His only match with a result was a *1/4 tag in Chattanooga. He falls from 47th to 102nd."
    },
    {
     "n": "Rick Rude",
     "title": "Pinned clean on live television",
     "text": "Barry Windham beat him with the superplex in Chicago. Rude drew Windham at ****1/4 the night before, but the houses were 1,400, 2,500, 1,500 and 750. He drops from ninth to 16th."
    },
    {
     "n": "El Hijo Del Santo",
     "title": "Home with his knee",
     "text": "Santo hasn't wrestled since he tore his meniscus on August 4, and he's down from 35th to 47th. Acapulco gets him back on August 28."
    }
   ],
   "watch": [
    {
     "n": "Kerry Von Erich",
     "title": "He lost and went up",
     "text": "Kerry came within 15 seconds of a draw with Bret Hart in front of 16,000 at the Reunion Arena, the biggest house of the week that came only for wrestling. He's up nine places to 28th."
    },
    {
     "n": "Terry Garvin",
     "title": "The man who should have won",
     "text": "Garvin lost the North American title final to Al Perez's feet on the ropes and still ranks ahead of him, 88th to 125th. He was 106th a week ago."
    },
    {
     "n": "Universo 2000",
     "title": "One date in Dallas, a brother in trouble",
     "text": "Universo is 73rd. He won a tryout match in Dallas on Friday and refused to help Cien Caras in Monterrey on Sunday. Mexico and Texas would both like to know what he does next."
    }
   ]
  },
  "1991-08-12": {
    title: "Mutoh Is Number One, and the G1 Did It",
    dek: "Four G1 Climax cards drew 45,500 fans and $1.71 million, and New Japan has two of the top three. Keiji Mutoh leads, Shawn Michaels is second, and Masahiro Chono, who beat Mutoh in the final, goes from 27th to third. Satánico makes the jump of the week.",
    paras: [
      "Keiji Mutoh is the new number one at 89.6, up from 11th. He won B Block, went 30 minutes with Shinya Hashimoto on Saturday and submitted to Masahiro Chono's STF in Sunday's final (****1/4). He lost the tournament, but nobody else is this well known on two continents: his work as the Great Muta in WCW counts along with his New Japan matches, and he has the best television score in the world. Chono won the G1 and is third at 87.2, up from 27th. Shawn Michaels is between them after a week of winning on every card he worked.",
      "Correction: this edition replaces the one first published, which had Chono first and Mutoh third. Some matches had been left off wrestlers' records because the cards list them by a surname, a team name or a second ring name. Every edition back to July 24 has been recounted, and the charts and the weekly moves on this page use the corrected numbers."
    ],
    rise: [
      {n: "Keiji Mutoh", title: "The best-known man in the business", text: "Mutoh beat Tatsumi Fujinami in Nagoya (****) and Scott Norton at Sumo Hall (***3/4), drew with Hashimoto to win his block, and lost a 24-minute final. The last three nights drew 11,500 and $460,000 each."},
      {n: "Masahiro Chono", title: "The first G1 champion", text: "Chono made Bam Bam Bigelow, IWGP champion Riki Choshu and Mutoh submit to the STF, and went 30 minutes with Sting in between. He headlined all three Sumo Hall nights, and he's 24 places higher than a week ago."},
      {n: "Satanico", title: "The jump of the week", text: "Satánico goes from 122nd to fourth. He lost the ***** six-man in Friday's main event at Arena México, in front of 15,500 paying $209,250, then won a ****1/4 trios match on Sunday. The crowds are as loud for him as for anyone in Mexico."},
      {n: "Tracy Smothers", title: "WCW's hardest-working man", text: "Smothers pinned Terrance Taylor in Myrtle Beach (****1/4), took the tag champions to 14 minutes in Charlotte (****1/4) and pinned Butch Reed on Saturday Night. The houses were tiny, but he goes from 32nd to 11th."},
      {n: "Sting", title: "Undefeated and gone home", text: "Sting went through the G1 without losing: a double count-out with Choshu, a win over Bigelow and a 30-minute draw with Chono. He goes from 115th to 36th."}
    ],
    cool: [
      {n: "Paul Orndorff", title: "Good matches, empty buildings", text: "Orndorff defended the TV title three times, including ****1/2 with Rick Steiner, but in front of 1,000, 980 and 1,800 people. He drops from first to fifth."},
      {n: "Marty Jannetty", title: "One match while his partner had three", text: "Jannetty's only new match was the tag with Shane Douglas in Yokohama (****1/4, 10,500 fans). Michaels won three times in the States without him. Marty goes from second to 14th."},
      {n: "The Undertaker", title: "Short nights, small houses", text: "The Undertaker beat Hercules, Koko B. Ware and the Brooklyn Brawler with the Tombstone in about seven minutes or less each. The biggest of those houses was 6,500 in Los Angeles. He falls from eighth to 24th."},
      {n: "Vampiro Canadiense", title: "Missing since the haircut", text: "Vampiro hasn't been on a card this month, and what he earned at Verano de Escándalo is fading. He drops from 89th to 169th."}
    ],
    watch: [
      {n: "Shinya Hashimoto", title: "Next in line at New Japan", text: "Hashimoto drew with Mutoh over 30 minutes and pinned Kokina the next night to keep the IWGP tag titles. He's 28th, up from 56th."},
      {n: "Bushwhacker Luke", title: "Losing every night, and louder every night", text: "Luke lost in Rockford, Los Angeles, Albuquerque and Cedar Rapids, and still goes from 178th to 58th. The crowds are with him even when the result isn't."},
      {n: "Tarzan Goto", title: "FMW is back Saturday", text: "FMW hasn't run since 8/4, and Goto slid from 120th to 198th while it was dark. The Tosu festival on 8/17 is his first chance to get it back."}
    ]
  },
  "1991-08-05": {
    title: "Orndorff Is Number One",
    dek: "Paul Orndorff won the TV title and took the top spot the week WCW's houses fell apart. The WWF's Rockers and Beverly Brothers jump into the top 11, Choshu rides Sumo Hall to sixth, and Konnan slips to seventh without doing much wrong.",
    paras: [
      "Paul Orndorff is the new number one at 86.5, up from second. He won the vacant World Television title on WCW Pro on Sunday, beating Rick Steiner with his feet on the ropes, and defended it clean against Tracy Smothers in Topeka that night. He did it in the week WCW's Midwest loop drew 6,800 for four shows, which shows how much the belt and the reaction he gets are worth. Konnan, last week's number one, barely moved and drops to seventh because others jumped past him.",
      "The story under the top spot is the WWF tag division. Marty Jannetty goes from 92nd to third, Shawn Michaels from 67th to fourth, Beau Beverly from 51st to eighth and Blake Beverly from 69th to 11th. All four worked a full week of house shows and are being seen on TV every weekend. Riki Choshu rode the $440,000 Sumo Hall house from 24th to sixth. Going the other way, El Gigante gives back most of last week's Phoenix jump, from fifth to 35th, and Nikita Koloff drops from 16th to 33rd."
    ],
    rise: [
      {n: "Paul Orndorff", title: "The TV title, and the loudest reaction in WCW", text: "Orndorff beat Rick Steiner for the vacant World Television title on WCW Pro, feet on the ropes (***1/4), and beat Tracy Smothers clean in Topeka that night. His TV score is at the top of the scale, and his star rating jumped with the belt. WCW's houses are small, so he's number one without a big gate behind him."},
      {n: "Marty Jannetty", title: "From 92nd to third", text: "The Rockers worked Scranton, Hershey, Long Island, Indianapolis and Pensacola, so they have a box-office reading for the first time, and the Prime Time main with Demolition (****) put them all over TV. Jannetty took the pins on Long Island and in Pensacola, and crowds are reacting to him in a way they weren't a month ago. Shawn Michaels is fourth."},
      {n: "Beau Beverly", title: "The men who took out Virgil", text: "The Beverly Brothers have a box-office reading for the first time after a week of house shows at *** and better, including ***1/2 with the Rockers in Pensacola. The parking-lot attack on Virgil put them on Challenge. Beau is eighth, and Blake is 11th."},
      {n: "Riki Choshu", title: "$440,000 at Sumo Hall", text: "Choshu kept the IWGP title over Chono in 26:26 (****3/4) in front of 11,000, the biggest house in the world this week. The crowd reaction moved both men: Choshu goes from 24th to sixth, and Chono from 42nd to 21st."},
      {n: "Mr. Perfect", title: "Three defenses in a week", text: "Perfect beat Owen Hart on Prime Time (****), Jake Roberts on Long Island and Davey Boy Smith in Indianapolis, all with the Perfect-Plex. He goes from 47th to 13th, with Tito at SummerSlam next."},
      {n: "Ted DiBiase", title: "All over the weekend's TV", text: "The limo promo on All American, the Million Dollar Belt back on Challenge, and Piper vs. DiBiase signed for SummerSlam. DiBiase goes from 146th to 52nd, and Piper from 104th to 62nd."}
    ],
    cool: [
      {n: "El Gigante", title: "One big house, then small ones", text: "Last week's jump came off the Phoenix main event. This week he worked San Antonio and then the Midwest swing, his matches went -*3/4, *1/2, DUD and *, and he drops from fifth to 35th."},
      {n: "Nikita Koloff", title: "Champion of a cold loop", text: "Koloff headlined four Midwest shows that drew 6,800 between them, and kept the title by DQ again in Topeka. He falls from 16th to 33rd."},
      {n: "Konnan", title: "Still on top of Mexico", text: "Konnan didn't really go down. His number is nearly the same as last week, but the Verano credit is a week older and six men jumped past him. He's seventh."},
      {n: "Ron Harris", title: "Small houses", text: "The Bruise Brothers lost the 3/4* tag main in Wilmington and worked WCW's small Kansas City house. Ron drops from 22nd to 72nd, and Don from 21st to 60th."}
    ],
    watch: [
      {n: "Masahiro Chono", title: "The G1 Climax", text: "The G1 starts in Nagoya on 8/7 and ends with three nights at Sumo Hall, 8/9-8/11. Three big houses in a row will move Choshu, Chono, Sting and Mutoh more than anything else."},
      {n: "El Hijo Del Santo", title: "Out until Acapulco", text: "Santo is 18th, up from 40th, but he tore his meniscus at Arena Coliseo and is out until 8/28. Expect him to slide."},
      {n: "Tarzan Goto", title: "FMW's best worker this summer", text: "Goto's six FMW matches average about **1/2, on a tour where everything else averaged about 1/4*. FMW is off until Tosu on 8/17, so his number won't move much until then."}
    ]
  },
  "1991-07-29": {
    title: "Konnan Takes the Top Spot",
    dek: "Konnan shaved Vampiro in front of 16,200 at Arena México and is the biggest draw in the world this week. Paul Orndorff's TV title run puts him second, El Gigante and One Man Gang jump off the Phoenix house, and Hulk Hogan slips out of first.",
    paras: [
      "Konnan is the new number one, up from seventh. He kept the National title and took Vampiro's hair at Verano de Escándalo, a ***3/4 main event in front of 16,200 paying $194,400, then headlined Arena Coliseo the next night. A bigger house, a big-show credit and a louder building all moved him at once. Vampiro lost and still went from 116th to 56th: half of a sold-out hair match is worth more than a month of undercards. In WCW, Paul Orndorff climbed from 12th to second without headlining a single house. He's been on every Pro episode on the way to the TV title final, he beat Larry Zbyszko in the semifinal on 7/28, and no crowd in the company gets hotter for anyone. In Phoenix, Nikita Koloff and El Gigante beat Vader and One Man Gang in front of 12,502 for $162,526, more than twice WCW's average house. That one card takes El Gigante from 141st to fifth and One Man Gang from 212th to 33rd. With one main event behind them, those two places will move the most when the next houses come in.",
      "Hulk Hogan is seventh, down from first. He won three main events in three nights, but Rosemont drew 7,400 and New Haven 6,800, below what the WWF usually does, and his WrestleFest credit is starting to fade. All Japan's Budokan, 14,000 for $560,000, lifts both men in the Triple Crown match: Jumbo Tsuruta goes from 52nd to 27th and Steve Williams from 61st to 34th. Koloff's three title defences by DQ in four nights move him from 47th to 16th. Bret Hart had the match of the week, ****1/4 with Jeff Jarrett, and his own number went up, but 1,650 in Nashville is a small house and others rose faster: he drops from 14th to 31st."
    ],
    rise: [
      {n: "Konnan", title: "Hair, a sellout and the National title", text: "Konnan made Vampiro submit to the Tequila Sunrise after 26 minutes at Verano, then pinned Black Magic with the splash mountain at the Coliseo the next night. Two main events, the second-biggest gate in the world this week, and Arena México chanting his name: that's how he gets from seventh to first."},
      {n: "Paul Orndorff", title: "Every week on TV, a hot crowd every night", text: "Orndorff has won his way through the TV title tournament on WCW Pro and beat Zbyszko with a handful of tights in the semifinal on 7/28. He also beat Terry Taylor (**3/4) in Oakland and Black Bart in Phoenix, and stared down Rick Steiner after. He hasn't headlined a house, but nobody in WCW gets a louder reaction, and he's second in the world."},
      {n: "El Gigante", title: "The main event that drew $162,526", text: "El Gigante and Koloff beat Vader and One Man Gang in front of 12,502 in Phoenix, the best WCW house of the week. One night is all he has as a headliner, so this is a high number on a short record, but no one in the world moved further."},
      {n: "Nikita Koloff", title: "Champion every night", text: "Koloff kept the WCW title against Luger in Oakland and against Mr. Hughes on Power Hour, both by DQ, beat Luger again by DQ in a non-title match in El Paso, and pinned One Man Gang with the Russian Sickle in the Phoenix main event. Four main events in four nights take him from 47th to 16th."},
      {n: "Steve Williams", title: "Lost, but at the Budokan", text: "Williams didn't take the Triple Crown: Jumbo beat him with the Jumbo Knee after 17 minutes and Williams sprained his ankle. But he was in the main event of a 14,000 sellout, the best house in the world this week, and he climbs 27 places to 34th. Jumbo, who kept the belts, goes from 52nd to 27th."},
      {n: "The Mountie", title: "On TV with the Boss Man's challenge", text: "Boss Man called out the Mountie for a Jailhouse Match at SummerSlam on Superstars, and he'd already had the ****1/4 match of the WWF's week with Tito Santana in San Francisco. Being on TV every week takes him from 59th to 17th. Tito is up too, from 42nd to 19th."}
    ],
    cool: [
      {n: "Hulk Hogan", title: "Main events, smaller houses", text: "Hogan won the flag match in San Francisco and pinned Slaughter in Rosemont and the Warlord in New Haven. But the last two drew 7,400 and 6,800, and WrestleFest is two weeks behind him now. He's still seventh in the world."},
      {n: "Bret Hart", title: "A great match in a small building", text: "Bret's Sharpshooter win over Jeff Jarrett was ****1/4, the best match of the week, and his own number went up. But 1,650 in Nashville is a small house, everyone around him rose faster, and he drops from 14th to 31st."},
      {n: "Jushin Liger", title: "Off the cards", text: "Liger hasn't wrestled since the rubber match with Brian Pillman in Inglewood on 7/23, and his credit from the Bash is fading. He drops from 18th to 53rd, and his CMLL deal has one date left."},
      {n: "MS-1", title: "The crowd turned on him for the wrong reason", text: "MS-1 lost to Blue Panther at the Coliseo and jumped Negro Casas in Neza after Satánico lost. Being the heel isn't the problem; the problem is that the crowds this week cared about the men he attacked, not about him. He falls from 54th to 107th."}
    ],
    watch: [
      {n: "Rick Steiner", title: "The TV title final on Sunday", text: "Steiner is eighth, and he meets Orndorff for the vacant TV title on Pro Sunday 8/4. The winner gets the belt and every Pro episode after it."},
      {n: "One Man Gang", title: "From 212th to 33rd in one night", text: "OMG took the pin in Phoenix, but he was in the main event of the best WCW house of the week. A man with one headline house can fall as fast as he rose: watch where he is on next week's cards."},
      {n: "Eddie Guerrero", title: "The top free agent", text: "Eddie is 28th in the world and his USWA deal is down to its last dates. He worked USWA in Jonesboro and the CMLL main event in Neza this month, and whoever signs him gets one of the best workers on the list."}
    ]
  },
  "1991-07-26": {
    title: "Osaka Lifts Jumbo and Misawa",
    dek: "A sold-out Osaka and the angle of the All Japan tour move Jumbo Tsuruta and Mitsuharu Misawa up the list. SATO and Tito Santana climb off the WWF's Texas swing, and Stan Hansen and the Undertaker slip after losses.",
    paras: [
      "Two nights before the Budokan, All Japan sold 6,000 tickets in Osaka for $210,000, the best gate of its summer tour, and the men at the top of that card rose with it. Jumbo Tsuruta beat Stan Hansen clean with the backdrop driver and was then driven onto his own belts by Steve Williams; he jumps from 70th to 52nd. Misawa pinned Terry Gordy in the ****3/4 match of the night and climbs from 79th to 65th. Hansen took the loss and drops from 19th to 31st.",
      "In Texas, the WWF's B crew drew 3,050 in Amarillo, and two men did well out of it. SATO beat Rick Martel clean and moves from 89th to 67th, and Tito Santana beat the Berzerker and goes from 57th to 42nd. The Undertaker won a ** main event by countout and slips to 35th; the Big Boss Man, hurt in that match, falls to 48th and won't wrestle again until SummerSlam. The top of the list holds: Hogan, Garvin, Negro Casas, Michael Hayes and Atlantis, with Barry Windham up to eighth after beating the Great Muta in San Bernardino."
    ],
    rise: [
      {n: "Jumbo Tsuruta", title: "The champion in the biggest angle of the tour", text: "Jumbo beat Stan Hansen clean in front of a sold-out Osaka, then took two Doctor Bombs from Steve Williams, the second onto the Triple Crown belts, and got up with his fist in the air. Nobody in All Japan has the fans behind him like that going into Saturday at the Budokan."},
      {n: "Mitsuharu Misawa", title: "A clean pin on the champions", text: "Misawa pinned Terry Gordy with the running elbow in a ****3/4 non-title match, two nights after Super Generation lost their title shot in Yokohama. He also ran Abdullah off after the fork attack on Rusher Kimura, which sets up Saturday's Texas Death match."},
      {n: "SATO", title: "Even with Martel", text: "Martel went for the ropes again in Amarillo, and SATO kicked his feet off and beat him with a superplex in a ***1/2 match. Add the ****1/4 match with Mr. Perfect in Toronto on 7/21, and SATO has had two of the best WWF matches of the past five days."},
      {n: "Dean Malenko", title: "Three good nights with Ogawa", text: "Dean made Yoshinari Ogawa tap to the Texas cloverleaf in Osaka at ****1/4, with Joe helping from the floor. It's the third excellent match the Malenkos have had with Ogawa in two weeks, and the crowds have started to boo them like they mean it."},
      {n: "Bobby Eaton", title: "His night with Pillman", text: "Eaton pinned Brian Pillman with the Alabama Jam in San Bernardino, the best match on the card at ***1/4, one night after losing to him by DQ. Paul E. was in the middle of both. Eaton moves from 90th to 80th."}
    ],
    cool: [
      {n: "Stan Hansen", title: "Pinned clean by the champion", text: "Hansen went 18 minutes with Jumbo in Osaka and lost to the backdrop driver, after Misawa pinned him with the Tiger Driver in Sapporo 7/21. He's still a top-35 draw on both sides of the Pacific, but the losses have taken him out of the top 25."},
      {n: "Big Boss Man", title: "Out until SummerSlam", text: "Boss Man hurt his left knee landing on the floor in the Amarillo main event and lost to the Undertaker by countout. He's off every card until SummerSlam, and a wrestler who isn't working can't hold his place on the list."},
      {n: "The Undertaker", title: "A countout and a ** main event", text: "The Undertaker won in Amarillo, but by countout in a ** match on a show that drew 3,050."}
    ],
    watch: [
      {n: "Steve Williams", title: "Still unpinned, and Jumbo's next", text: "Williams hasn't been pinned on the whole Summer Action Series, he laid Jumbo out on the belts in Osaka, and he gets the Triple Crown match at the Budokan on Saturday. A win there would make him the biggest gaijin draw in Japan."},
      {n: "Shane Douglas", title: "A bad loss at the wrong time", text: "Jimmy Hart got involved and IRS made Douglas submit in Amarillo, the night before Douglas gets Mr. Perfect for the Intercontinental title in San Francisco. Douglas still climbed nine places on the strength of his ****1/4 match with the Mountie in Toronto, but the title match will decide which way he goes."},
      {n: "Eddie Gilbert", title: "His Memphis deal is almost up", text: "Eddie walked out on his brother in Dallas and Hot Stuff International has been coming apart in public ever since. His USWA deal is down to its last dates, and whether he stays is the question in Memphis."}
    ]
  },
  "1991-07-24": {
    title: "TV Makes the Star",
    dek: "The first Draw Index says what promoters have known for years: the wrestlers on television every week, and on the big pay-per-views, are the ones who draw. Hulk Hogan tops the list, with the Freebirds right behind him.",
    paras: [
      "The Report's first Draw Index runs every working wrestler in ten promotions through the same questions: does he sell tickets, is he on television, does the building come alive for him, is he a star, are his matches any good, and was he on the last big pay-per-view? Put that way, the list belongs to the men fans see every Saturday night and on the July PPVs. Nineteen of the top 25 work for WCW or the WWF, and the top five were all on national TV and on WrestleFest or the Bash.",
      "Hulk Hogan is first: he headlined WrestleFest in front of 51,357, the biggest house in the world, and he's on Superstars every week. Jimmy Garvin and Michael Hayes are second and third: the Freebirds won the tag titles on TBS and have been the loudest act in WCW since. Barry Windham and Lex Luger, who main-evented the Bash in the cage, are right behind. The other side of it is Mexico: the Consejo is doing the best business per wrestler anywhere, but none of it has been on television yet, and its stars rank lower for it. The Index moves every week."
    ],
    rise: [
      {n: "Jimmy Garvin", title: "The Freebirds own Saturday night", text: "The Freebirds won the tag tournament final on WCW Saturday Night in Johnson City on July 20, Hayes pinning Smothers after a DDP trip, and they've been on TBS every week since the Bash. Then they took the belts on the road: Knoxville, Nashville, and $156,000 in Inglewood. Nobody in WCW gets a louder reaction than Garvin, and that has him right on Hogan's heels."},
      {n: "Riki Chōshu", title: "The champion on TV Asahi", text: "Chōshu is the IWGP champion and the face of World Pro Wrestling: the title defense against Mike Rotunda in Osaka went out on TV Asahi, and so did the Sapporo main event, where he beat Keiji Mutoh and then had Chono's STF locked on him. With the Sumo Hall title match coming, no wrestler in Japan is seen by more people every week."},
      {n: "Rick Steiner", title: "The tournament made him", text: "Steiner beat Arn Anderson in the TV Title quarterfinals on WCW Pro, went ***3/4 with Rick Rude at the Bash, and has beaten the Great Muta clean in their series. Teaming with Barry Windham to beat Rude & Eaton in Inglewood didn't hurt either."},
      {n: "Jake Roberts", title: "Everyone knows the DDT", text: "Jake hasn't had a great match all month, but he's been on USA Network's Prime Time, and night after night he's in front of 10,000 or more in Edmonton, Winnipeg, Philadelphia and Toronto. He wins with the DDT, the fans know exactly what's coming, and they buy tickets to see it."}
    ],
    cool: [
      {n: "Negro Casas", title: "Mexico's biggest draw, but not on TV", text: "Casas headlined the biggest Arena México house of the year (15,500 and $209,250 on July 19), beat Black Magic at ****1/2 in Puebla, and his box-office number is among the best in the Index. What keeps him out of the top 25 is that none of it has been on television or pay-per-view: the Consejo has neither on the air yet. When the Televisa tapings start airing, watch him climb."},
      {n: "The Mountie", title: "The best matches nobody saw", text: "Match of the night at WrestleFest, ****1/4 with Snuka in Philadelphia, ****1/4 over Shane Douglas in Toronto. The Mountie is the best worker in the WWF right now, but he hasn't been on one of its TV shows all month, and losing to Tito at WrestleFest only gave him a small PPV bump. One week on Superstars would change that."},
      {n: "Black Magic", title: "Great matches, no wins, no TV", text: "Black Magic has had two ****1/2 matches this month, including the loss to Casas in Puebla, and was in the $209,250 main event at Arena México. But he's 0 for 6, and he hasn't been on television anywhere. Fans can't get behind a man who never wins and never gets seen."},
      {n: "Hulk Hogan", title: "On top, but the matches are a worry", text: "Nobody touches Hogan at the box office, WrestleFest above all, and he's on Superstars every week; that's why he's first. The worry is the Warlord series: a DUD in Saskatoon and -*1/2 for the title defense in Toronto. Fans still bought the tickets. How many more times will they? And the WrestleFest bump fades if he isn't on top at SummerSlam."},
      {n: "Sting", title: "Starting over in New Japan", text: "Sting's last month in WCW was as good as anyone's: ***** with Vader in Salisbury and ****3/4 losing the U.S. Title to Rick Rude on his way out. The Bash still gives him a PPV bump, but the Index counts where a wrestler is working now, and Japanese fans haven't seen him on TV Asahi yet. That changes when New Japan puts him on in August."},
      {n: "Ric Flair", title: "One night isn't a month", text: "Flair has worked one match in the USWA, a roll-up over Terry Funk in Dallas (***1/4), and that alone can't carry a number. He came to the USWA to headline, so expect the climb to start once he's on Championship TV every week."},
      {n: "Giant Baba", title: "Out hurt since Chiba", text: "Baba was stretchered out after the Abdullah match in Chiba on July 3 and hasn't wrestled since; he's back after Budokan. The Index only counts what happens in the ring, and his two matches in July were the two lowest-rated in All Japan."},
      {n: "Randy Savage", title: "Not on a card all month", text: "Savage hasn't wrestled on a WWF card or a WWF TV show in July, and a star who isn't working can't draw. His number says more about the calendar than about the Macho Man."}
    ],
    watch: [
      {n: "Stan Hansen", title: "A top-25 draw, and his Memphis dates are running out", text: "Hansen works both sides of the Pacific, All Japan and Memphis, and he's one of only three men in the top 25 who do. His USWA deal has five dates left. Expect offers."},
      {n: "Terry Funk", title: "Two dates left in Memphis", text: "Funk has two dates left on his USWA deal. He lost to Flair in Dallas, but on a roll-up with the tights, and Funk vs. Kevin Von Erich on July 1 was one of the best-rated matches in the world this month."},
      {n: "Bobby Fulton", title: "The other half of the Fantastics", text: "Three dates left with All Japan. Tommy Rogers is the hotter half, but they draw as a team; if Fulton goes home, the most surprising act on the tour goes with him."}
    ]
  }
};
