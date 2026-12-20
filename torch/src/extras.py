# Data boxes for the back of the issue (from the site data, week of 8/5-8/11/1991)
GATES = [("$460,000","11,500","NJPW","Tokyo, Sumo Hall 8/9 (G1)"),("$460,000","11,500","NJPW","Tokyo, Sumo Hall 8/10 (G1)"),
 ("$460,000","11,500","NJPW","Tokyo, Sumo Hall 8/11 (G1 final)"),("$420,000","10,500","WWF","Yokohama 8/9 (with SWS)"),("$330,000","11,000","NJPW","Nagoya 8/7 (G1)"),
 ("$209,250","15,500","CMLL","Arena M&eacute;xico 8/9 (TV)"),("$163,400","4,300","WWF","Takasaki 8/5 (with SWS)"),("$97,500","6,500","WWF","Los Angeles 8/9"),
 ("$85,500","9,500","CMLL","Arena M&eacute;xico 8/11"),("$72,800","5,200","WWF","Cedar Rapids 8/11")]
gates = ('<div class="keep tbl"><h2 class="box">TORCH BUSINESS: TOP TEN HOUSES</h2><table>' + ''.join(
  f'<tr><td class="n">{g}</td><td>{a}</td><td><b>{p}</b> {w}</td></tr>' for g,a,p,w in GATES) +
  '</table><p class="note">At the other end: WCW ran six shows this week, St. Joseph through Roanoke, and the best of them was $38,988 at the TV taping. None of the six would have made this list.</p></div>')
TVR = [("CMLL on Televisa","Mexico","11.4","10.9"),("USWA Championship TV","Memphis","11.0","10.7"),("NJPW World Pro Wrestling","TV Asahi","7.6","7.5"),
 ("WWF Superstars","synd.","3.8","3.6"),("USWA Mid-South Showcase","local","3.6","3.4"),("WCW Saturday Night","TBS","3.3","3.2"),
 ("WWF Wrestling Challenge","synd.","3.3","3.2"),("WWF Prime Time","USA","2.9","2.8"),("WWF All American","USA","2.4","2.4"),
 ("WCW Pro","synd.","2.0","2.0"),("GWF Major League Wrestling","ESPN","0.9","0.9"),("GWF Red Zone","synd.","0.8","0.8")]
tvr = ('<div class="keep tbl"><h2 class="box">TV RATINGS</h2><table><tr class="h"><td>Show</td><td></td><td class="n">Rtg</td><td class="n">Last</td></tr>' + ''.join(
  f'<tr><td>{a}</td><td>{b}</td><td class="n"><b>{c}</b></td><td class="n">{d}</td></tr>' for a,b,c,d in TVR) +
  '</table><p class="note">Torch estimates. Memphis, Mexico and Japan figures are measured on their own scales, not comparable with the U.S. cable and syndication numbers.</p></div>')
COMING = [("Mon. Aug. 12","WWF in Davenport. Prime Time on USA carries two of the Portland matches: Dino Bravo vs. the Warlord and the Rockers vs. Demolition. WCW tapes TV in Gainesville."),
 ("Thu. Aug. 15","TWA in Allentown, tournament semifinals: Chris Candido vs. J.T. Smith and Al Snow vs. Action Jackson."),
 ("Fri. Aug. 16","WWF in Montreal. WCW in Chattanooga, and Lex Luger vs. Steve Armstrong on WorldWide."),
 ("Sat. Aug. 17","WCW Saturday Night, live from Chicago. USWA at Reunion Arena: Bret Hart vs. Kerry Von Erich, Iron Man II; Gilbert vs. Austin, Southern title vs. Loser Leaves Town; Bill Dundee vs. Brian Christopher for the vacant TV title. All Japan opens the Summer Action Series II at Korakuen Hall. FMW's Fire Battle in Tosu."),
 ("Sun. Aug. 18","CMLL in Monterrey, a three-way match with masks and hair at stake. WWF in Toronto. WCW Main Event: Luger vs. Brunzell, Orndorff vs. Black Bart."),
 ("Sun. Aug. 25","WWF SummerSlam, Madison Square Garden: Hogan vs. Sid, Perfect vs. Tito, the Nasty Boys vs. the Legion of Doom, Boss Man vs. the Mountie, Piper vs. DiBiase. WCW at the Omni: Koloff vs. Luger and Rude vs. Windham. Power Pro's Summer's End in Nashville.")]
coming = '<div class="keep coming"><h2 class="box">COMING UP</h2>' + ''.join(f'<p><b>{d}:</b> {t}</p>' for d,t in COMING) + '</div>'
