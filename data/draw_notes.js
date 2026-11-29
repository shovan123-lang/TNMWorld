/* TNM World Wrestling Report: Draw Index write-ups, one edition per World Clock advance.
   Shown on the Draw Index page (#draws): the newest edition dated on or before the world date.
   Written by hand in the Report's voice, kayfabe only. Each item: n (the wrestler's name as on his Talent File),
   title, text. Sections: rise (on the rise), cool (cooling off / lower than the name), watch (ones to watch).
   The numbers on the page (ranks, parts, risers and fallers) come from data/draws.js on their own. */
const DRAW_NOTES = {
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
