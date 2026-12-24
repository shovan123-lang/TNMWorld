/* Broadcast teams by promotion (Sean, 2026-12-24). Shown on each promotion's Overview (names, jobs, who calls what)
   and in full on its Roster page. crew: [name, job, note]; shows: [program, outlet, voices]. A crew entry named
   "To establish" is an unfilled chair. Add only people who have worked a show already on the site. */
const BROADCAST = {
 wcw:{crew:[
  ["Jim Ross","Lead play-by-play","The voice of Saturday Night and WCW Pro. He also does the sit-down interviews and hosts the WCW Hotline."],
  ["Tony Schiavone","Commentary and host","Works beside Ross on Saturday Night and Pro, and hosts Main Event from the arena floor."],
  ["Gordon Solie","Power Hour host, WNN desk","Fronts Power Hour on Saturday mornings and reads the news from the WNN desk on Main Event."],
  ["Chris Cruise","WorldWide play-by-play","Took over the WorldWide microphone with the July 26 premiere."],
  ["Eric Bischoff","Interviewer","Runs the interview podium at ringside on WorldWide and Saturday Night."],
  ["Gary Michael Cappetta","Ring announcer",""]],
  shows:[["Saturday Night","TBS","Jim Ross & Tony Schiavone; Eric Bischoff at the podium"],["Power Hour","TBS","Gordon Solie"],["Main Event","TBS","Tony Schiavone; Gordon Solie at the WNN desk"],["WorldWide","Syndicated","Chris Cruise; Eric Bischoff at the podium"],["WCW Pro","Syndicated","Jim Ross & Tony Schiavone"]]},
 wwf:{crew:[
  ["Vince McMahon","Play-by-play and host","Calls Superstars and hosts Prime Time Wrestling in front of the studio audience."],
  ["Randy Savage","Superstars commentary","Retired from the ring and in the Superstars booth beside McMahon."],
  ["Gorilla Monsoon","Wrestling Challenge play-by-play","Opens and closes Challenge every Sunday."],
  ["Lord Alfred Hayes","Commentary and interviews","Monsoon's partner on Challenge."],
  ["Bobby Heenan","Prime Time co-host","The Brain works the studio floor against McMahon. Jimmy Hart has become his favorite target."],
  ["Gene Okerlund","Interviews, All American host","Mean Gene handles the big interviews and hosts All American Wrestling."],
  ["Hillbilly Jim","All American co-host","In the studio with Okerlund on Sunday mornings."],
  ["Sean Mooney","WWF Update, Event Center","Runs the news desk across the WWF's programs."],
  ["Howard Finkel","Ring announcer",""]],
  shows:[["Superstars","Syndicated","Vince McMahon & Randy Savage; Gene Okerlund interviews, Sean Mooney on Update"],["Wrestling Challenge","Syndicated","Gorilla Monsoon & Lord Alfred Hayes"],["Prime Time Wrestling","USA Network","Vince McMahon & Bobby Heenan"],["All American Wrestling","USA Network","Gene Okerlund & Hillbilly Jim; Sean Mooney at the news desk"]]},
 uswa:{crew:[
  ["Lance Russell","Lead announcer and host","Hosts Championship TV and Mid-South Showcase, and previews the towns from the Control Center."],
  ["Dave Brown","Commentary and interviews","Russell's partner at the desk."],
  ["Corey Maclin","Interviewer","Works the interview set and the aisle."],
  ["Michael St. John","Event Center","Handles the Event Center updates and special announcements."]],
  shows:[["Championship TV","Syndicated","Lance Russell & Dave Brown; Corey Maclin interviews"],["Mid-South Showcase","Regional syndication","Lance Russell & Dave Brown; Corey Maclin interviews"]]},
 gwf:{crew:[
  ["Craig Johnson","Play-by-play","The straight man at the Global Dome desk."],
  ["Scott Hudson","Color commentary","Johnson's partner since the debut taping."],
  ["Scott Anthony","Guest commentary","At the desk while his broken right wrist heals. He's there for The Cartel, not for the viewers."],
  ["Boni Blackstone","Interviewer, Hotline co-host","Has the interview set and co-hosts the Global Wrestling Hotline."],
  ["Joe Pedicino","Hotline co-host","One of the men running the company, and on camera from the Hotline newsroom."]],
  shows:[["Major League Wrestling","ESPN","Craig Johnson, Scott Hudson & Scott Anthony; Boni Blackstone interviews"],["Red Zone","Syndicated","Craig Johnson & Scott Hudson; Boni Blackstone interviews"]]},
 ajpw:{crew:[
  ["Kenji Wakabayashi","Play-by-play","Nippon TV's lead voice on All Japan since he took over from Takao Kuramochi in 1990."],
  ["Akira Fukuzawa","Play-by-play","The younger Nippon TV announcer, on the All Japan broadcasts since April 1989."],
  ["Kosuke Takeuchi","Color commentary","The wrestling magazine editor has been in the Nippon TV booth since 1978."],
  ["Ryu Nakata","Ring announcer","Has announced for All Japan since the spring of 1980."],
  ["To establish","Second ring announcer",""]],
  shows:[["All Japan Pro Wrestling","Nippon TV","Kenji Wakabayashi or Akira Fukuzawa, with Kosuke Takeuchi"]]},
 njpw:{crew:[
  ["Yoshinari Tsuji","Play-by-play","TV Asahi's lead voice on World Pro Wrestling."],
  ["Kero Tanaka","Ring announcer","Hidekazu Tanaka has introduced New Japan's wrestlers since August 1980."],
  ["To establish","Color commentary","The network supplies and pays the booth."]],
  shows:[["World Pro Wrestling","TV Asahi","Yoshinari Tsuji"]]},
 cmll:{crew:[
  ["Alfonso Morales","Play-by-play","The Doctor is the steady voice of lucha libre on Televisa."],
  ["Arturo Rivera","Commentary","El Rudo joined the lucha booth in 1990 and makes no secret of whose side he's on."],
  ["Miguel Linares","Commentary","Part of the booth alongside Morales."],
  ["Raúl Sarmiento","Commentary","Part of the booth alongside Morales."],
  ["To establish","Arena México ring announcer",""]],
  shows:[["Viernes at Arena México","Televisa","Alfonso Morales & Arturo Rivera, with Miguel Linares and Raúl Sarmiento"]]},
 asw:{crew:[["To establish","MC and ring announcer",""]],shows:[]},
 twa:{crew:[["Tod Gordon","Ring announcer","The TWA's money partner also handles the ring introductions."],["To establish","Commentary",""]],shows:[]},
 fmw:{crew:[["Shoichi Arai","Ring announcer","Has been FMW's ring announcer since the promotion opened in 1989."]],shows:[]},
 pp:{crew:[["To establish","Commentary",""],["To establish","Ring announcer",""]],shows:[]}
};
