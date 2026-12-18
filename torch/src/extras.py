# Data boxes for the back of the issue (from the site data, week of 7/29-8/4/1991)
GATES = [("$440,000","11,000","NJPW","Tokyo, Sumo Hall 7/30"),("$203,840","12,740 paid","WWF","Worcester, Centrum 7/29 (TV)"),
 ("$189,000","14,000","CMLL","Arena M&eacute;xico 8/2 (TV)"),("$141,000","9,400","WWF","Nassau Coliseum 8/2"),("$93,600","7,200","WCW","San Antonio 7/29"),
 ("$88,400","6,800","WWF","Pensacola 8/4 (est.)"),("$88,400","6,800 paid","WCW","Corpus Christi 7/30"),("$86,800","6,200","WWF","Indianapolis 8/3"),
 ("$77,500","3,100","NJPW","Morioka 7/29"),("$62,400","4,800","WWF","Portland, Me. 7/30 (TV)")]
gates = ('<div class="keep tbl"><h2 class="box">TORCH BUSINESS: TOP TEN HOUSES</h2><table>' + ''.join(
  f'<tr><td class="n">{g}</td><td>{a}</td><td><b>{p}</b> {w}</td></tr>' for g,a,p,w in GATES) +
  '</table><p class="note">At the other end: WCW\'s four Midwest shows from Springfield to Topeka grossed $81,600 combined, less than San Antonio did on its own.</p></div>')
TVR = [("USWA Championship TV","Memphis","10.7","11.2"),("CMLL on Televisa","Mexico","10.9","10.7"),("WWF Superstars","synd.","3.6","3.7"),
 ("USWA Mid-South Showcase","local","3.4","3.5"),("WCW Saturday Night","TBS","3.2","3.1"),("WWF Wrestling Challenge","synd.","3.2","3.2"),
 ("WWF Prime Time","USA","2.8","2.7"),("WWF All American","USA","2.4","2.3"),("WCW Pro","synd.","2.0","2.0"),
 ("GWF Major League Wrestling","ESPN","0.9","new"),("GWF Red Zone","synd.","0.8","0.7")]
tvr = ('<div class="keep tbl"><h2 class="box">TV RATINGS</h2><table><tr class="h"><td>Show</td><td></td><td class="n">Rtg</td><td class="n">Last</td></tr>' + ''.join(
  f'<tr><td>{a}</td><td>{b}</td><td class="n"><b>{c}</b></td><td class="n">{d}</td></tr>' for a,b,c,d in TVR) +
  '</table><p class="note">Torch estimates. Memphis and Mexico figures are local and national market ratings on their own scales, not comparable with the U.S. cable and syndication numbers.</p></div>')
COMING = [("Wed. Aug. 7","NJPW G1 Climax opens in Nagoya, with Riki Choshu vs. Sting on top. The tournament ends with three nights at Sumo Hall, Aug. 9 to 11."),
 ("Fri. Aug. 9","WWF/SWS in Yokohama: Hulk Hogan vs. Genichiro Tenryu."),
 ("Fri. Aug. 9","CMLL at Arena M&eacute;xico: Los Guerreros defend the trios titles against Los Brazos."),
 ("Sat. Aug. 10","WCW Saturday Night, live from Greensboro."),
 ("Thu. Aug. 15","TWA in Allentown, tournament semifinals: Chris Candido vs. J.T. Smith and Al Snow vs. Action Jackson."),
 ("Sat. Aug. 17","USWA at Reunion Arena: Bret Hart vs. Kerry Von Erich in the Iron Man rematch, and Eddie Gilbert vs. Steve Austin, Southern title vs. Loser Leaves Town. FMW returns with the Tosu festival show."),
 ("Sun. Aug. 25","WWF SummerSlam, Madison Square Garden: Hogan vs. Sid, Perfect vs. Tito, Boss Man vs. Mountie, Piper vs. DiBiase, the six-man and the wedding.")]
coming = '<div class="keep coming"><h2 class="box">COMING UP</h2>' + ''.join(f'<p><b>{d}:</b> {t}</p>' for d,t in COMING) + '</div>'
