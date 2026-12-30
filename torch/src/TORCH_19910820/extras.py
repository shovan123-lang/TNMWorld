# Data boxes for the back of the issue (from the site data, week of 8/12-8/18/1991)
GATES = [("$320,000","16,000","USWA","Dallas, Reunion Arena 8/17"),("$189,000","14,000","CMLL","Arena M&eacute;xico 8/16 (TV)"),("$97,500","6,500","WWF","Montreal 8/16"),
 ("$96,000","8,000","CMLL","Monterrey 8/18"),("$94,500","10,500","CMLL","Arena M&eacute;xico 8/17"),("$90,000","6,000","WWF","Landover 8/17"),
 ("$90,000","5,000","WWF","Toronto 8/18 (TSN)"),("$60,000","2,000","AJPW","Tokyo, Korakuen Hall 8/17"),("$60,000","2,000","AJPW","Tokyo, Korakuen Hall 8/18"),("$47,400","3,950","WCW","Anderson, S.C. 8/13 (TV)")]
gates = ('<div class="keep tbl"><h2 class="box">TORCH BUSINESS: TOP TEN HOUSES</h2><table>' + ''.join(
  f'<tr><td class="n">{g}</td><td>{a}</td><td><b>{p}</b> {w}</td></tr>' for g,a,p,w in GATES) +
  '</table><p class="note">FMW\'s Tosu card isn\'t ranked. The 48,221 there bought tickets to a rock festival.</p></div>')
TVR = [("CMLL on Televisa","Mexico","10.9","11.4"),("USWA Championship TV","Memphis","10.1","11.0"),("All Japan (Sunday)","Nippon TV","6.6","6.4"),
 ("WWF Superstars","synd.","3.7","3.8"),("USWA Mid-South Showcase","local","3.7","3.6"),("WWF Wrestling Challenge","synd.","3.4","3.3"),
 ("WCW Saturday Night","TBS","3.3","3.3"),("WWF Prime Time","USA","3.0","2.9"),("WWF All American","USA","2.5","2.4"),("WCW Main Event","TBS","2.3","2.2"),
 ("WCW WorldWide","synd.","2.1","2.0"),("WCW Pro","synd.","2.0","2.0"),("WCW Power Hour","TBS","1.8","1.7"),("GWF Major League Wrestling","ESPN","0.9","0.9"),("GWF Red Zone","synd.","0.8","0.8")]
tvr = ('<div class="keep tbl"><h2 class="box">TV RATINGS</h2><table><tr class="h"><td>Show</td><td></td><td class="n">Rtg</td><td class="n">Last</td></tr>' + ''.join(
  f'<tr><td>{a}</td><td>{b}</td><td class="n"><b>{c}</b></td><td class="n">{d}</td></tr>' for a,b,c,d in TVR) +
  '</table><p class="note">Torch estimates. Memphis, Mexico and Japan figures are measured on their own scales, not comparable with the U.S. cable and syndication numbers.</p></div>')
COMING = [("Mon. Aug. 19","USWA at the Mid-South Coliseum: Jerry Lawler vs. Eric Embry. Prime Time has two more Portland matches, Tito Santana vs. the Barbarian and the Mountie vs. Bushwhacker Luke. All Japan in Noda."),
 ("Fri. Aug. 23","TWA in Trenton: Austin Idol and Bam Bam Bigelow sign their contract. CMLL's Middleweight tournament opens at Arena M&eacute;xico. GWF taping in Dallas."),
 ("Sat. Aug. 24","WCW Saturday Night, live from Jacksonville. TSN airs the WWF from Maple Leaf Gardens. CMLL's International Gran Prix, with &Aacute;ngel Azteca's mask vs. Sangre Chicana's hair."),
 ("Sun. Aug. 25","WWF SummerSlam, Madison Square Garden: Hogan vs. Sid, Perfect vs. Tito, LOD vs. the Nasty Boys, Piper vs. DiBiase, Boss Man vs. the Mountie, Beefcake vs. Skinner, Rockers vs. Demolition, Barbarian vs. Haku, a six-man with Duggan and Slaughter, and a wedding."),
 ("Sun. Aug. 25","WCW at the Omni: Koloff vs. Luger, Rude vs. Windham, Freebirds vs. Enforcers, Orndorff vs. Gibson, Simmons vs. Vader."),
 ("Sun. Aug. 25","New Japan in Kawasaki on TV Asahi. Power Pro's Summer's End in Nashville: Mike Awesome vs. Lance Storm.")]
coming = '<div class="keep coming"><h2 class="box">COMING UP</h2>' + ''.join(f'<p><b>{d}:</b> {t}</p>' for d,t in COMING) + '</div>'
