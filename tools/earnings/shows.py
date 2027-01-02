# Per-show participants for July 1991 per-appearance promotions.
# Each show: promo, date, label, mult, gate, main=(pct, [names]), semi=(pct,[names]) list, people=[names], extra={name: flat $} for off-scale workers
NH=["Nightmare Danny Davis","Nightmare Ken Wayne"]; NK=["Brian Christopher","Tony Williams"]
SHOWS=[
 dict(p="uswa",d="1991-07-01",show="Memphis · Star Wars 1991 (PPV)",mult=3,gate=121020,logged=39424,
  main=[(0.12,["Bret Hart","Kerry Von Erich"])],
  semi=[(0.06,["Terry Funk","Kevin Von Erich","Eddie Gilbert","Jeff Jarrett"])],
  people=["El Hijo Del Santo","Scott Taylor","Mark Canterbury","Honky Tonk Man","Moondog Rex","Moondog Spot",*NH,
   "Dennis Condrey","Doug Gilbert",*NK,"Rob Zakowski","Sam Houston","Jerry Lawler","Jamie Dundee","Andre the Giant",
   "Bill Dundee","Jimmy Valiant","Chris Adams","Eric Embry","Tom Prichard","Dutch Mantell","Dirty White Boy","Rex King",
   "Sweet Daddy Falcone","Steve Austin","Brickhouse Brown","Diamond Studd","Eddie Gilbert","Terry Funk","Kevin Von Erich",
   "Ric Flair","Scott Steiner","Tully Blanchard","Stan Hansen","Dan Spivey","Robert Fuller","Jeff Jarrett","Bret Hart",
   "Kerry Von Erich","Missy Hyatt","Paul Ellering"]),
 dict(p="uswa",d="1991-07-03",show="Jonesboro · Worldwide (S1 E11)",mult=1,gate=3000,logged=2150,
  people=["Sam Houston","Mark Canterbury","Eddie Guerrero","Rob Zakowski","Kevin Von Erich","Terry Funk","Chris Adams",
   "Eric Embry","Tom Prichard","Jim Powers","Kerry Von Erich","Honky Tonk Man","Oliver Peters",*NK,"Scott Taylor",
   "Jimmy Valiant","Bill Dundee","Dirty White Boy","Rex King"],
  extra={"Jan Vang":15,"Jody Burt":15,"Johnny Rich":15}),
 dict(p="uswa",d="1991-07-06",show="Memphis · Championship Wrestling (live TV)",mult=2,gate=54000,logged=14510,
  main=[(0.10,["Kerry Von Erich","Andre the Giant"])],semi=[(0.05,["Diamond Studd","Dennis Condrey"])],
  people=["Sam Houston","Scotty Flamingo","Scott Steiner","Robert Fuller","Tully Blanchard","Diamond Studd","Dennis Condrey",
   "Missy Hyatt","Steve Austin","Paul Ellering","Jamie Dundee","Jimmy Valiant","Scott Taylor",*NK,"El Hijo Del Santo",
   "The Spellbinder","The Masked Avenger","Kerry Von Erich","Andre the Giant","Ric Flair"],
  extra={"Johnny Rich":30}),
 dict(p="uswa",d="1991-07-10",show="Evansville · Worldwide (S1 E12)",mult=1,gate=16000,logged=2320,
  people=["Scotty Flamingo","Sweet Daddy Falcone","Moondog Rex","Moondog Spot","Honky Tonk Man","Mark Canterbury",
   "Jim Powers","Rob Zakowski","Kerry Von Erich","Eddie Gilbert","Missy Hyatt","Steve Austin","Bret Hart","Bill Dundee",
   "Chris Adams","Stan Hansen","Dan Spivey"],
  extra={"Jos LeDuc":15,"Kerry Brown":15}),
 dict(p="uswa",d="1991-07-13",show="Louisville · House show",mult=2,gate=67500,logged=19615,
  main=[(0.10,["Kerry Von Erich","Bret Hart","Andre the Giant","Jamie Dundee"])],semi=[(0.05,["Steve Austin","Diamond Studd"])],
  people=["Jim Powers","Sweet Daddy Falcone","Scotty Flamingo","Scott Taylor","Sam Houston","Jeff Jarrett","Doug Gilbert",
   "Eddie Gilbert","Stan Hansen","Dan Spivey",*NK,"Ric Flair","Terry Funk","Kevin Von Erich","Scott Steiner",
   "Tully Blanchard","Dirty White Boy","Rex King","Robert Fuller",*NH,"Eric Embry","Tom Prichard","Steve Austin",
   "Diamond Studd","Kerry Von Erich","Bret Hart","Andre the Giant","Jamie Dundee","Paul Ellering","Missy Hyatt"]),
 dict(p="uswa",d="1991-07-17",show="Jonesboro · Worldwide (S1 E13)",mult=1,gate=3500,logged=1610,
  people=["Scotty Flamingo","Jim Powers","Sam Houston","Dirty White Boy","Rex King","Jerry Lawler","Eddie Guerrero",
   "The Spellbinder","Jimmy Valiant","Bill Dundee","Brickhouse Brown","Dennis Condrey","Doug Gilbert","Missy Hyatt",
   "Moondog Spot","Moondog Rex","Mark Canterbury","Honky Tonk Man","Robert Fuller"],
  extra={"Les Thornton":15,"Lino Ingram":15}),
]
BRAZOS=["Brazo De Oro","Brazo De Plata","El Brazo"]; INTO=["Jaque Mate","Masakre","Pierroth Jr"]
SHOWS+=[
 dict(p="uswa",d="1991-07-20",show="Dallas · Championship TV Special (Sportatorium)",mult=2,gate=49500,logged=16865,extra_label="guest fee",extra={"Volador":400,"Ultimo Dragón":400,"Black Magic":400,"Pierroth Jr":400},  # payroll = per-appearance total + CMLL guest fees
  main=[(0.10,["Ric Flair","Terry Funk"])],semi=[(0.05,["Sam Houston","Scotty Flamingo"])],
  people=["Jamie Dundee","Jimmy Valiant","Kevin Von Erich","Eric Embry","Tom Prichard",*NH,"Dennis Condrey",
   "Scott Steiner","Tully Blanchard","Dirty White Boy","Rex King","Dan Spivey","Diamond Studd","Brickhouse Brown",
   "Doug Gilbert","Eddie Gilbert","El Hijo Del Santo","Rob Zakowski","Sam Houston","Scotty Flamingo","Ric Flair",
   "Terry Funk","Chris Adams","Kerry Von Erich","Bret Hart","Paul Ellering","Missy Hyatt"]),  # CMLL guests Volador, Ultimo Dragón, Black Magic, Pierroth Jr.: $400 each (Sean, 2026-11-29)
 dict(p="cmll",d="1991-07-05",show="Mexico City · Viernes Espectacular",mult=2,gate=189000,logged=44780,
  main=[(0.08,["Konnan","Atlantis","Rayo De Jalisco Jr","Vampiro Canadiense","Cien Caras","Universo 2000"])],
  semi=[(0.04,["Blue Panther","Kamala"])],
  people=["Toshiyo Yamada","Ultimo Dragón",*BRAZOS,*INTO,"Volador","El Hijo Del Santo","MS-1","Satánico","Chavo Guerrero",
   "Fuerza Guerrera","Eddie Guerrero","Blue Panther","Kamala","Konnan","Atlantis","Rayo De Jalisco Jr","Vampiro Canadiense",
   "Cien Caras","Universo 2000"]),
 dict(p="cmll",d="1991-07-06",show="Mexico City · Sábado de Lucha Libre",mult=1,gate=41040,logged=9650,
  people=["Toshiyo Yamada","La Diabólica","Konnan","Rayo De Jalisco Jr","Atlantis","Vampiro Canadiense","Kamala","Black Magic",
   "El Dandy","Blue Panther","MS-1","Satánico","Cien Caras","Máscara Año 2000","Eddie Guerrero","Chavo Guerrero",
   "Brazo De Oro","El Brazo","Brazo De Plata"]),
 dict(p="cmll",d="1991-07-08",show="Puebla · Monday in Puebla",mult=1,gate=7515,logged=8850,
  people=["Eddie Guerrero","Chavo Guerrero","Jaque Mate","Brazo De Oro","Brazo De Plata","Rayo De Jalisco Jr","Negro Casas",
   "Black Magic","Art Barr","Ángel Azteca","Ultimo Dragón","Volador","Blue Panther","El Dandy","MS-1","Pierroth Jr",
   "Konnan","Vampiro Canadiense"]),
 dict(p="cmll",d="1991-07-10",show="Naucalpan · Lucha Libre en Naucalpan",mult=1,gate=64800,logged=7050,
  people=["Ángel Azteca","El Hijo Del Santo","Negro Casas","Espectro Jr","Masakre","MS-1","La Diabólica","Lola González",
   "Volador","Rayo De Jalisco Jr","Silver King","Satánico","Atlantis","Black Magic","Konnan","Apolo Dantes"]),
 dict(p="cmll",d="1991-07-12",show="Mexico City · Viernes Espectacular",mult=2,gate=120000,logged=40400,
  main=[(0.08,["Vampiro Canadiense","Kamala","Konnan","Blue Panther"])],semi=[(0.04,["Eddie Guerrero","Brazo De Plata"])],
  people=["Negro Casas","Felino","Jerry Estrada","Javier Cruz","Art Barr","The Lightning Kid","Atlantis","Rayo De Jalisco Jr",
   "Ángel Azteca",*INTO,"Octagón","El Hijo Del Santo","Volador","Ultimo Dragón","Satánico","MS-1","El Dandy",
   "Eddie Guerrero","Brazo De Plata","Chavo Guerrero","Vampiro Canadiense","Kamala","Konnan",
   "Blue Panther"]),  # Cien Caras and Fuerza Guerrera were in angles only and aren't counted (matches the logged $40,400)
 dict(p="cmll",d="1991-07-13",show="Mexico City · Sábado de Lucha Libre",mult=1,gate=43200,logged=9400,
  people=["Octagón","Espectro Jr","Volador","El Hijo Del Santo","Jerry Estrada","Javier Cruz","Satánico","MS-1",
   "Blue Panther","Ultimo Dragón",*BRAZOS,"Cien Caras","Máscara Año 2000","Universo 2000",
   "Chavo Guerrero","Eddie Guerrero","Fuerza Guerrera","Kamala","Black Magic","Art Barr"]),  # El Dandy (run-in) and Masakre (watched) were angles only
 dict(p="cmll",d="1991-07-14",show="Guadalajara · Lucha Libre en Domingo",mult=1,gate=77220,logged=7100,
  people=["Felino","Silver King","Tony Arce","Vulcano","Toshiyo Yamada","Lola González","Apolo Dantes","Pierroth Jr",
   "Sangre Chicana","Blue Panther","Cien Caras","Máscara Año 2000","Universo 2000","Konnan","Atlantis","Rayo De Jalisco Jr"]),
 dict(p="cmll",d="1991-07-17",show="Acapulco · Coliseo Acapulco debut",mult=1,gate=27000,logged=7930,
  people=["Ultimo Dragón","The Lightning Kid","Atlantis","Negro Casas","Felino","Art Barr","Jerry Estrada",
   "La Diabólica","Lola González","Vulcano","Tony Arce","Cien Caras","Konnan"],
  extra={"Jushin Liger":810,"The Blue Blazer":810,"Mike Rotunda":810},extra_label="guest fee, 3% of the $27,000 gate"),
 dict(p="cmll",d="1991-07-19",show="Mexico City · Viernes Espectacular (Tercias semifinals)",mult=2,gate=209250,logged=49060,
  main=[(0.08,["Konnan","Blue Panther","Negro Casas","Vampiro Canadiense","Kamala","Black Magic"])],
  semi=[(0.04,["Sangre Chicana","Apolo Dantes","Silver King","Felino"])],
  people=["El Hijo Del Santo","Volador","Ultimo Dragón",*BRAZOS,"Pantera Sureña","Lola González",
   "Eddie Guerrero","Chavo Guerrero","Fuerza Guerrera","Atlantis","Ángel Azteca","Rayo De Jalisco Jr",
   "Octagón","The Lightning Kid","Vulcano","Masakre","Pierroth Jr","Sangre Chicana","Apolo Dantes","Silver King","Felino",
   "Konnan","Blue Panther","Negro Casas","Vampiro Canadiense","Kamala","Black Magic"],
  extra={"Rob Zakowski":50},extra_label="USWA guest, flat fee"),
 dict(p="cmll",d="1991-07-20",show="Mexico City · Sábado de Lucha Libre (Arena Coliseo)",mult=1,gate=45360,logged=4250,  # per-appearance total
  people=["Ángel Azteca","Jerry Estrada","Silver King","Apolo Dantes","Eddie Guerrero","Chavo Guerrero","Fuerza Guerrera",
   *BRAZOS,"La Diabólica","Pantera Sureña","Toshiyo Yamada","Lola González"]),
 dict(p="cmll",d="1991-07-21",show="Puebla · Domingo de Coliseo (Arena Puebla)",mult=1,gate=27216,logged=6750,  # per-appearance total
  people=["Jerry Estrada","Javier Cruz","Tony Arce","Vulcano","The Lightning Kid","Pierroth Jr","Art Barr","Ángel Azteca",
   "Toshiyo Yamada","Lola González","Negro Casas","Felino","MS-1","Satánico","Blue Panther","El Dandy","Octagón","Masakre"]),
 dict(p="asw",d="1991-07-03",show="Southport · Holiday camp tour, Show 1",mult=1,gate=5000,logged=2070,
  people=["Tony St. Clair","El Gran Hamada","Iceman King Parsons","Giant Haystacks","Gary Albright","Dory Funk Jr.","Doc Dean",
   "Hector Guerrero","Bob Backlund","Bruce Hart","Robbie Brookside","Iron Mike Sharpe","Fit Finlay","Steve Regal"]),
 dict(p="asw",d="1991-07-06",show="Bognor Regis · Holiday camp tour, Show 2",mult=1,gate=5000,logged=2080,
  people=["Robbie Brookside","Tony St. Clair","Bob Backlund","Doc Dean","Ivan Putski","Danny Boy Collins","Dave Taylor",
   "Fit Finlay","Steve Regal","Iron Mike Sharpe","Bruce Hart","Hector Guerrero","Giant Haystacks","Johnny Saint"]),
 dict(p="asw",d="1991-07-10",show="Camber Sands · Holiday camp tour, Show 3",mult=1,gate=5000,logged=2085,
  people=["Doc Dean","Skull Murphy","Gary Albright","Ivan Putski","Johnny Saint","Steve Regal","Bob Backlund","Fit Finlay",
   "Giant Haystacks","Robbie Brookside","Big Daddy"]),
 dict(p="asw",d="1991-07-17",show="Skegness · Holiday camp tour, Show 4",mult=1,gate=5000,logged=1755,
  people=["Gary Albright","Tony St. Clair","Bruce Hart","Iceman King Parsons","Skull Murphy","Iron Mike Sharpe",
   "Steve Regal","Danny Boy Collins","Big Daddy","Robbie Brookside","Giant Haystacks","Dave Taylor"]),
 dict(p="twa",d="1991-07-19",show="Allentown, PA · Spot show",mult=1,gate=10800,logged=2875,
  people=["Austin Idol","Bob Armstrong","Buddy Landell","Chris Candido","J.T. Smith","The Nightstalker","Bunkhouse Buck",
   "Don Harris","Ron Harris","Bad News Brown","Mr. Sandman","Al Snow","Action Jackson"]),
 dict(p="twa",d="1991-07-27",show="Trenton, NJ · Spot show (CYO Center)",mult=1,gate=7590,logged=2350,
  people=["Action Jackson","Bad News Brown","J.T. Smith","Bob Armstrong","Austin Idol","Bunkhouse Buck","Chris Candido",
   "Mr. Sandman","Al Snow","Buddy Landell"]),
 dict(p="pp",d="1991-07-02",show="Nashville · Power Hour",mult=1,gate=1000,logged=775,
  people=["The Lightning Kid","Judge Dread","Chris Benoit","Johnny B. Badd","Brad Armstrong","Bobby Duncum Jr.","Devon Hughes",
   "Buzz Sawyer","Mike Awesome","Lance Storm","Marcus Alexander Bagwell","Tatanka","Leatherface","Steven Dunn","Paul Bearer",
   "Chris Jericho","Bart Gunn","Bill Watts","Rocky Johnson"]),
 dict(p="fmw",d="1991-07-19",show="Sagamihara · Summer tour, Night 1",mult=1,gate=15580,logged=9950,
  people=["Eiji Ezaki","Akihito Ichihara","Rie Nakamura","Yukie Nabeno","The Shooter","Grigory Verichev",
   "Boris Gogichashvili","Koba Kurtanidze","Mark Starr","Jimmy Backlund","Combat Toyoda","Megumi Kudo",
   "Svetlana Goundarenko","Debbie Combs","Atsushi Onita","Leon Spinks","Masashi Honda","Kevin Sullivan",
   "Yukihide Ueno","The Sheik","Sabu","Mitsuhiro Matsunaga","Katsuji Ueda","Mr. Pogo","Big Titan",
   "Horace Boulder","Sambo Asako","Ricky Fuji"]),  # Tarzan Goto on tape only (NJPW Sapporo), not paid
 dict(p="fmw",d="1991-07-20",show="Konan · Summer tour, Night 2",mult=1,gate=26540,logged=6580,  # per-appearance total
  people=["Masashi Honda","Yukihide Ueno","Eriko Tsuchiya","Rie Nakamura","Keiko Iwami","Yukie Nabeno","The Sheik",
   "Horace Boulder","Sabu","Ricky Fuji","Big Titan","Sambo Asako","Atsushi Onita","Grigory Verichev","Tarzan Goto","Mr. Pogo"]),
 dict(p="fmw",d="1991-07-22",show="Kochi · Summer tour, Night 3",mult=1,gate=22150,logged=5810,  # per-appearance total
  people=["Eiji Ezaki","Akihito Ichihara","Kevin Sullivan","Yukihide Ueno","Megumi Kudo","Yoshika Maedomari",
   "Katsuji Ueda","Koba Kurtanidze","Sabu","Mitsuhiro Matsunaga","Mr. Pogo","Big Titan","Horace Boulder",
   "Atsushi Onita","Sambo Asako","Ricky Fuji"]),
 dict(p="uswa",d="1991-07-24",show="Evansville · Mid-South Showcase Ep 1 (TV taping)",mult=1,gate=16000,logged=0,  # no ledger payroll yet; gate is the onesheet projection
  people=["Jim Powers","The Spellbinder","Jamie Dundee","Scott Taylor","Paul Ellering","Rex King","Dirty White Boy",*NK,
   "Chris Adams","Dennis Condrey","Eric Embry","Tom Prichard",*NH,"Mark Canterbury","Robert Fuller","Moondog Spot",
   "Moondog Rex","Honky Tonk Man","Dan Spivey","Andre the Giant","Scotty Flamingo","Steve Austin","Missy Hyatt",
   "Brickhouse Brown"]),
 dict(p="cmll",d="1991-07-24",show="Naucalpan · Lucha Libre en Naucalpan (El Toreo)",mult=1,gate=70200,logged=14850,  # per-appearance total
  people=["Sangre Chicana","Apolo Dantes","Jerry Estrada","Javier Cruz","Kamala","Tony Arce","Toshiyo Yamada","Lola González",
   "La Diabólica","Pantera Sureña","Cien Caras","Máscara Año 2000","Silver King","Vulcano","Octagón","The Lightning Kid",
   "Ángel Azteca","Masakre","Pierroth Jr","Espectro Jr","Blue Panther","Negro Casas","Felino","Eddie Guerrero",
   "Chavo Guerrero","Fuerza Guerrera","Satánico","MS-1","El Dandy","El Hijo Del Santo","Volador","Ultimo Dragón",
   "Konnan","Rayo De Jalisco Jr","Vampiro Canadiense","Black Magic"]),
 dict(p="asw",d="1991-07-24",show="Prestatyn · Holiday camp tour, Show 5",mult=1,gate=5000,logged=0,
  people=["Sonny Beach","Skull Murphy","Tony St. Clair","Iron Mike Sharpe","Kendo Nagasaki","Danny Boy Collins",
   "Ivan Putski","Gary Albright","Steve Regal","Fit Finlay","Johnny Saint","Doc Dean","Bob Backlund","Bruce Hart",
   "Giant Haystacks","Big Daddy"]),
 dict(p="cmll",d="1991-07-26",show="Mexico City · Verano de Escándalo (supershow, Televisa taping)",mult=3,gate=194400,logged=68310,  # per-appearance total
  main=[(0.10,["Konnan","Vampiro Canadiense"])],
  semi=[(0.05,["Eddie Guerrero","Chavo Guerrero","Fuerza Guerrera","El Hijo Del Santo","Volador","Ultimo Dragón"])],
  people=["Mascarita Sagrada","Aguilita Solitaria","Octagoncito","Espectrito","Piratita Morgan","Pequeño Cobarde",
   "Esther Moreno","Cynthia Moreno","La Sirenita","María del Ángel","India Sioux","Karla Ivonne",
   "The Lightning Kid","Rayo De Jalisco Jr","Art Barr","Jerry Estrada","Octagón","Atlantis","Masakre","Pierroth Jr",
   *BRAZOS,"Satánico","MS-1","El Dandy","Toshiyo Yamada","La Diabólica",
   "Eddie Guerrero","Chavo Guerrero","Fuerza Guerrera","El Hijo Del Santo","Volador","Ultimo Dragón",
   "Konnan","Vampiro Canadiense"]),
 dict(p="fmw",d="1991-07-26",show="Tokuyama · Summer tour, Night 4",mult=1,gate=20120,logged=6580,  # per-appearance total
  people=["Yukihide Ueno","Masashi Honda","Kevin Sullivan","Sambo Asako","Yuki Morimatsu","Yukie Nabeno","Rie Nakamura",
   "Eriko Tsuchiya","The Sheik","Boris Gogichashvili","Combat Toyoda","Megumi Kudo","Tarzan Goto","Mr. Pogo",
   "Atsushi Onita","Sabu"]),
 dict(p="gwf",d="1991-07-26",show="Dallas · Global Dome debut (TV taping: MLW Eps 1-5, Red Zone Ep 1)",mult=1,gate=21420,logged=5385,  # per-appearance total
  people=["The Patriot","Al Perez","Stan Lane","Chris Walker","Steve Simpson","Makhan Singh","Terry Garvin","Gary Young",
   "Brian Adias","Adrian Street","Jerry Lynn","Doug Somers","John Hawk","Booker T","Stevie Ray","Axl Rotten",
   "Barry Horowitz","Rasta the Voodoo Man","Randy Rhodes","Billy Black","Pvt. Terry Daniels","The Zebra Kid",
   "Jimmy James","Big Bully Busick","Craig Johnson","Scott Hudson","Boni Blackstone","Sensational Sherri","J.R. Foley"]),
 dict(p="uswa",d="1991-07-27",show="Nashville · Championship TV taping (Fairgrounds)",mult=1,gate=19800,logged=4235,  # per-appearance total
  people=["Jim Powers","Rob Zakowski","Diamond Studd","Doug Gilbert","Scotty Flamingo","Tony Williams","Rex King","Dirty White Boy",
   *NH,"Steve Austin","Brickhouse Brown","Missy Hyatt","Ric Flair","Tom Prichard","Eric Embry","Kevin Von Erich",
   "Scott Steiner","Tully Blanchard","Bill Dundee","Jimmy Valiant","Kerry Von Erich","Chris Adams","Bret Hart","Jeff Jarrett",
   "Paul Ellering","Jamie Dundee","Andre the Giant","Dan Spivey","Sam Houston"]),
 dict(p="fmw",d="1991-07-27",show="Himeji · Summer tour",mult=1,gate=19520,logged=6460,  # per-appearance total
  people=["Akihito Ichihara","Eiji Ezaki","Kevin Sullivan","Mark Starr","Eriko Tsuchiya","Keiko Iwami","Grigory Verichev",
   "Katsuji Ueda","Leon Spinks","Koba Kurtanidze","Big Titan","The Gladiator","Sambo Asako","Ricky Fuji","Atsushi Onita",
   "Mr. Pogo","Tarzan Goto"]),
 dict(p="fmw",d="1991-07-29",show="Settsu · Summer tour (parking lot)",mult=1,gate=17520,logged=6530,  # per-appearance total
  people=["Eiji Ezaki","Masashi Honda","Akihito Ichihara","Yukihide Ueno","Kevin Sullivan","Jimmy Backlund","Megumi Kudo",
   "Yukie Nabeno","Combat Toyoda","Eriko Tsuchiya","Sabu","Boris Gogichashvili","Mitsuhiro Matsunaga","Sambo Asako",
   "Mr. Pogo","Horace Boulder","Atsushi Onita","Ricky Fuji"]),
 dict(p="fmw",d="1991-07-30",show="Haibara · Summer tour",mult=1,gate=21550,logged=7940,  # per-appearance total
  people=["Katsuji Ueda","The Shooter","Leon Spinks","Koba Kurtanidze","Kevin Sullivan","Masashi Honda",
   "Yoshika Maedomari","Eriko Tsuchiya","Megumi Kudo","Kumiko Matsuda","Big Titan","The Gladiator",
   "Grigory Verichev","Eiji Ezaki","Atsushi Onita","Sabu","Mitsuhiro Matsunaga","The Sheik","Mr. Pogo","Ricky Fuji"]),
 dict(p="fmw",d="1991-07-31",show="Fukui · Summer tour",mult=1,gate=19488,logged=6940,  # per-appearance total
  people=["Eiji Ezaki","Jimmy Backlund","Kevin Sullivan","Yukihide Ueno","Leon Spinks","Katsuji Ueda",
   "Combat Toyoda","Eriko Tsuchiya","Big Titan","The Gladiator","Sambo Asako","Sabu",
   "Atsushi Onita","Ricky Fuji","Tarzan Goto","Mr. Pogo"]),
 dict(p="fmw",d="1991-08-01",show="Yokkaichi · Summer tour",mult=1,gate=27048,logged=7130,  # per-appearance total
  people=["Akihito Ichihara","Masashi Honda","Megumi Kudo","Rie Nakamura","Yoshika Maedomari","Keiko Iwami",
   "Kevin Sullivan","Yukihide Ueno","Big Titan","The Gladiator","Sambo Asako","Ricky Fuji",
   "Tarzan Goto","Horace Boulder","Atsushi Onita","Sabu","Mr. Pogo","The Sheik"]),
 dict(p="cmll",d="1991-08-01",show="Mexico City · Jueves de Coliseo (Arena Coliseo)",mult=1,gate=36720,logged=11000,  # per-appearance total; Atlantis and Cien Caras no-showed (not paid)
  people=["Mascarita Sagrada","Octagoncito","Justicierito","Espectrito","Pierrothito","Pequeño Goliath",
   "Toshiyo Yamada","Lola González","Pantera Sureña","La Diabólica","Blue Panther","Negro Casas","Felino",
   "Satánico","MS-1","Pierroth Jr","Octagón","Rayo De Jalisco Jr","Ángel Azteca","Masakre","Kamala","Black Magic",
   "Konnan","El Hijo Del Santo","El Dandy","Sangre Chicana","Máscara Año 2000","Universo 2000"]),
 dict(p="uswa",d="1991-07-31",show="Jonesboro · Mid-South Showcase Ep 2 (TV taping)",mult=1,gate=3500,logged=0,  # no ledger payroll yet; gate is the projection from 7/17
  people=["Sam Houston","Tom Prichard","Eric Embry",*NH,"Jamie Dundee","Paul Ellering","Tony Williams","Diamond Studd",
   "Brian Christopher","Mark Canterbury","Honky Tonk Man","Moondog Rex","Eddie Gilbert","Doug Gilbert","Steve Austin","Missy Hyatt"],
  extra={"Johnny Rich":15}),
 dict(p="uswa",d="1991-08-02",show="Dallas · House show (Convention Center Arena)",mult=1,gate=46200,logged=4655,
  people=[*NH,*NK,"Stan Hansen","Rob Zakowski","Kerry Von Erich","Diamond Studd","Jeff Jarrett","Tom Prichard",
   "Scott Steiner","Tully Blanchard","Dirty White Boy","Robert Fuller","Steve Austin","Doug Gilbert","Eddie Gilbert","Missy Hyatt",
   "Jamie Dundee","Andre the Giant","Bill Dundee","Jimmy Valiant","Paul Ellering","Bret Hart","Eric Embry",
   "Ric Flair","Terry Funk","Kevin Von Erich","Dan Spivey"]),
 dict(p="cmll",d="1991-08-02",show="Mexico City · Viernes Espectacular, Televisa taping (Arena México)",mult=1,gate=189000,logged=13450,
  people=["Mascarita Sagrada","Espectrito","Pantera Sureña","La Diabólica","Neftaly","Toshiyo Yamada","Lola González","Xóchitl Hamada",
   "Volador","El Hijo Del Santo","Ultimo Dragón","Jerry Estrada","Art Barr","Pierroth Jr",
   "Eddie Guerrero","Chavo Guerrero","Fuerza Guerrera",*BRAZOS,
   "Octagón","Blue Panther","Negro Casas","Masakre","Satánico","Black Magic",
   "Konnan","Atlantis","Rayo De Jalisco Jr","Cien Caras","Máscara Año 2000","Universo 2000"]),
 dict(p="asw",d="1991-08-02",show="Bognor Regis · Holiday camp tour, Show 7",mult=1,gate=5000,logged=1920,
  people=["Kendo Nagasaki","Bruce Hart","Fit Finlay","Dave Taylor","Ivan Putski","Danny Boy Collins","Johnny Saint","Dan Kroffat",
   "Steve Regal","Robbie Brookside","Dory Funk Jr.","Bob Backlund","Hector Guerrero"]),
 dict(p="twa",d="1991-08-02",show="Wilmington, DE · Spot show",mult=1,gate=6500,logged=4000,  # Bennett and Malenko paid at their FMW rates
  people=["Bunkhouse Buck","Mr. Sandman","J.T. Smith","Bob Armstrong","Chris Candido",
   "Billy Joe Travis","Buddy Landell","Bad News Brown","Al Snow","Action Jackson","Don Harris","Ron Harris","Austin Idol","Bam Bam Bigelow","Reggie Bennett","Debbie Malenko"]),
 dict(p="gwf",d="1991-08-02",show="Dallas · Global Dome TV taping (Red Zone Ep 2 exclusives + Sportatorium Brawl dark main)",mult=1,gate=12600,logged=1750,  # 1,800 at $7 (estimate, Sean OK 12/17); dark main ran as its own FCA card, pay counts
  people=["Jerry Lynn","Doug Somers","Al Perez","Brian Adias","Terry Garvin","Jimmy James","Booker T","Chris Walker"]),
 dict(p="gwf",d="1991-08-05",show="ESPN · Major League Wrestling Ep 6 (taped 8/2, Dallas Sportatorium)",mult=1,gate=0,logged=2063,  # air slot, no gate; Jim Cornette's first paid appearance ($288)
  people=["Stevie Ray","Randy Rhodes","Gary Young","Axl Rotten","Stan Lane","Pvt. Terry Daniels","The Patriot","Barry Horowitz","Jim Cornette"]),
 dict(p="gwf",d="1991-08-06",show="ESPN · Major League Wrestling Ep 7 (taped 8/2, Dallas Sportatorium)",mult=1,gate=0,logged=2050,  # air slot, no gate
  people=["Steve Simpson","The Zebra Kid","John Hawk","Rasta the Voodoo Man","Adrian Street","Billy Black","Big Bully Busick","Gary Young","Booker T","Stevie Ray","Al Perez"]),
 dict(p="gwf",d="1991-08-07",show="ESPN · Major League Wrestling Ep 8 (taped 8/2, Dallas Sportatorium)",mult=1,gate=0,logged=3863,  # air slot, no gate; first TNM7 Modern card. 12 lumberjacks at 2/3 of their rate ($1,550; Sean's standing rule 2026-12-16)
  people=["Scott Anthony","Brian Adias","Jerry Lynn","Axl Rotten","Al Perez","Barry Horowitz","Stan Lane","Terry Garvin","Jim Cornette"],
  share={n:(2/3,"lumberjack, 2/3") for n in ["Adrian Street","Big Bully Busick","Gary Young","Doug Somers","Stevie Ray","Booker T",
   "The Patriot","Chris Walker","Steve Simpson","Pvt. Terry Daniels","Randy Rhodes","Jimmy James"]}),
 dict(p="gwf",d="1991-08-08",show="ESPN · Major League Wrestling Ep 9 (taped 8/2, Dallas Sportatorium)",mult=1,gate=0,logged=2163,  # air slot, no gate; second TNM Modern GWF card. Lane in the Cornette segment; Sherri ringside for Somers (Site to-do)
  people=["Pvt. Terry Daniels","Doug Somers","Sensational Sherri","Big Bully Busick","Jimmy James","Jim Cornette","Stan Lane",
   "Chris Walker","Steve Simpson","Booker T","Stevie Ray"]),
 dict(p="asw",d="1991-08-07",show="Brean Sands · Holiday camp tour, Show 8",mult=1,gate=5000,logged=1570,  # first ASW card in TNM7 Modern
  people=["Dan Kroffat","Tony St. Clair","Black Magic","Hector Guerrero","Steve Regal","Danny Boy Collins","Gary Albright","Dory Funk Jr.",
   "Bob Backlund","Fit Finlay","Kendo Nagasaki"]),
 dict(p="asw",d="1991-07-31",show="Minehead · Holiday camp tour, Show 6",mult=1,gate=5000,logged=0,
  people=["Bruce Hart","Iron Mike Sharpe","Steve Regal","Sonny Beach","Doc Dean","Hector Guerrero","Ivan Putski",
   "Danny Boy Collins","Fit Finlay","Skull Murphy","Robbie Brookside","Dave Taylor","Johnny Saint","Tony St. Clair",
   "Big Daddy","Iceman King Parsons","Giant Haystacks","Gary Albright","Bob Backlund","Kendo Nagasaki"]),
 dict(p="cmll",d="1991-07-27",show="Mexico City · Sábado de Lucha Libre (Arena Coliseo)",mult=1,gate=45360,logged=10250,  # per-appearance total
  people=["Mascarita Sagrada","Misteriosito","Aguilita Solitaria","Espectrito","Pequeño Cobarde","Piratita Morgan",
   "Irma Aguilar","Irma González","Vicky Carranza","Karla Ivonne","La Arpía","La Briosa","Blue Panther","MS-1",
   "Jerrito Estrada","MS 1/2","Pierrothito","Octagoncito","Justicierito","Fuercita Guerrera",
   "Martha Villalobos","Neftaly","Rossy Moreno","Lady Apache","Xóchitl Hamada","Zuleyma",
   "Konnan","Atlantis","Rayo De Jalisco Jr","Vampiro Canadiense","Kamala","Black Magic",
   "Cien Caras","Máscara Año 2000","Universo 2000"]),
 dict(p="cmll",d="1991-07-28",show="Nezahualcóyotl · Fan appreciation (Arena Neza)",mult=1,gate=25056,logged=9100,  # per-appearance total
  people=["Mascarita Sagrada","Octagoncito","Justicierito","Espectrito","Pierrothito","Pequeño Goliath",
   "Lola González","Pantera Sureña","Negro Casas","Satánico",
   "Atlantis","Rayo De Jalisco Jr","Ángel Azteca","Cien Caras","Máscara Año 2000","Universo 2000",
   "Konnan",*BRAZOS,"Eddie Guerrero","Chavo Guerrero","Art Barr"]),
 dict(p="uswa",d="1991-08-03",show="Memphis · Championship Wrestling (WMC-TV studio, live)",mult=1,gate=0,logged=3760,  # free studio show; segment talent paid as appearances
  people=["Sam Houston","Diamond Studd","Scott Taylor","Stan Hansen","Eric Embry","Tom Prichard","Kerry Von Erich",
   "Scott Steiner","Tully Blanchard","Brickhouse Brown","Sweet Daddy Falcone","Dirty White Boy","Rex King","Jim Powers",
   "Jeff Jarrett","Dennis Condrey","Terry Funk","Ric Flair","Bret Hart","Steve Austin","Missy Hyatt","Bill Dundee",
   "Paul Ellering","Mark Canterbury","Dan Spivey"],
  extra={"Johnny Rich":15}),
 dict(p="uswa",d="1991-08-03",show="Nashville · House show (Fairgrounds Arena)",mult=1,gate=10000,logged=2870,  # 1,000 at $10 projection (estimate)
  people=["Jim Powers","Rob Zakowski",*NH,"Stan Hansen","Scott Taylor","Doug Gilbert","Eddie Gilbert","Diamond Studd",
   "Brickhouse Brown","Mark Canterbury","Moondog Spot","Honky Tonk Man","Jeff Jarrett","Sam Houston","Tom Prichard","Eric Embry",
   "Kerry Von Erich","Dirty White Boy","Ric Flair","Chris Adams","Jamie Dundee","Bill Dundee","Paul Ellering"]),
 dict(p="uswa",d="1991-08-05",show="Memphis · Coliseum card (Mid-South Coliseum)",mult=1,gate=26000,logged=4695,  # 2,600 at $10 projection (estimate)
  people=["Scott Taylor","Tony Williams","Andre the Giant","Jimmy Valiant","Mark Canterbury","Robert Fuller","Moondog Spot","Moondog Rex",
   *NH,"Tom Prichard","Eric Embry","Bret Hart","Kerry Von Erich","Tully Blanchard","Diamond Studd","Steve Austin","Missy Hyatt",
   "Eddie Gilbert","Doug Gilbert","Stan Hansen","Dan Spivey","Bill Dundee","Brickhouse Brown","Paul Ellering",
   "Terry Funk","Kevin Von Erich","Ric Flair","Jeff Jarrett","Brian Christopher","Honky Tonk Man"]),
 dict(p="uswa",d="1991-08-06",show="Louisville · House show (Louisville Gardens)",mult=1,gate=16000,logged=3405,  # 1,600 at $10 projection (estimate)
  people=["The Spellbinder","The Masked Avenger","Brian Christopher","Moondog Spot","Steve Austin","Scott Taylor","Doug Gilbert","Nightmare Danny Davis",
   "Eddie Gilbert","Dennis Condrey","Honky Tonk Man","Moondog Rex","Mark Canterbury","Stan Hansen","Paul Ellering","Jeff Jarrett",
   "Kerry Von Erich","Jim Powers","Scott Steiner","Tully Blanchard","Ric Flair","Eric Embry","Tojo Yamamoto","Tom Prichard","Kevin Von Erich",
   "Sam Houston","Scotty Flamingo"]),
 dict(p="uswa",d="1991-08-07",show="Evansville · Mid-South Showcase Ep 3 (TV taping)",mult=1,gate=14400,logged=3025,  # 1,800 at $8 projection (estimate)
  people=["Sam Houston","Diamond Studd","Steve Austin","Missy Hyatt","Stan Hansen","Dan Spivey","Paul Ellering","The Spellbinder","The Masked Avenger",
   "Bill Dundee","Brian Christopher","Kerry Von Erich","Rob Zakowski","Miss Texas","Terri Power","Ric Flair","Tom Prichard","Kevin Von Erich","Terry Funk"],
  extra={"Jody Burt":15,"Jan Vang":15}),
 dict(p="uswa",d="1991-08-10",show="Memphis · Championship Wrestling (WMC-TV studio, live)",mult=1,gate=0,logged=4150,  # free studio show; studio segment talent paid as appearances (monitor inserts not)
  people=["Ric Flair","Rex King","Dirty White Boy","Ronnie P. Gossett","The Dirty White Girl","Sam Houston","The Masked Avenger","Stan Hansen","Dan Spivey",
   "Sweet Daddy Falcone","Moondog Spot","Brian Christopher","Moondog Rex","Steve Austin","Missy Hyatt","Jim Powers","Kerry Von Erich","Mark Canterbury",
   "Scott Steiner","Tully Blanchard","Rob Zakowski","The Spellbinder","Jeff Jarrett","Doug Gilbert","Jerry Lawler","Eric Embry","Tom Prichard",
   "Paul Ellering","Andre the Giant","Miss Texas","Terri Power","Bill Dundee"],
  extra={"Oliver Peters":15,"Red Tyler":15,"Alan Martin":15}),
 dict(p="uswa",d="1991-08-10",show="Nashville · House show (Fairgrounds Arena)",mult=1,gate=10000,logged=4300,  # 1,000 at $10 projection (estimate)
  people=["Mark Canterbury","Brickhouse Brown","Stan Hansen","Dan Spivey",*NH,"Kerry Von Erich","Doug Gilbert","Steve Austin","Missy Hyatt","Sam Houston",
   "Andre the Giant","Paul Ellering","Jimmy Valiant","Rex King","Dirty White Boy","The Dirty White Girl","Tom Prichard","Eric Embry","Miss Texas","Tojo Yamamoto",
   "Scott Steiner","Tully Blanchard","Moondog Spot","Moondog Rex","Ric Flair","Jeff Jarrett","Chris Adams","Terry Funk","Kevin Von Erich"]),
 dict(p="uswa",d="1991-08-12",show="Memphis · Coliseum card (Mid-South Coliseum)",mult=1,gate=24000,logged=4460,  # 2,400 at $10 projection (estimate); Gossett in the King's Court; Condrey's last match
  people=["Scott Taylor","Eddie Guerrero","Rob Zakowski","Doug Gilbert","Eddie Gilbert","Sam Houston","Missy Hyatt","Dennis Condrey",*NH,
   "Andre the Giant","Paul Ellering","Jimmy Valiant","Miss Texas","Eric Embry","Terri Power","Steve Austin","Brickhouse Brown","Jerry Lawler","Terry Funk",
   "Kevin Von Erich","Dirty White Boy","Rex King","The Dirty White Girl","Ronnie P. Gossett","Scott Steiner","Tully Blanchard","Jim Powers","The Spellbinder",
   "Stan Hansen","Jeff Jarrett"]),
 dict(p="gwf",d="1991-08-12",show="ESPN · Major League Wrestling Ep 11 (taped 8/9, Dallas Sportatorium)",mult=1,gate=0,logged=3113,  # air slot, no gate; the Patriot's taped insert not paid
  people=["Al Perez","Brian Adias","Chris Walker","Steve Simpson","Pvt. Terry Daniels","Jimmy James","Booker T","Axl Rotten","Doug Somers","Sensational Sherri",
   "Barry Horowitz","Terry Garvin","Stan Lane","Jim Cornette"]),
 dict(p="uswa",d="1991-08-14",show="Evansville · Mid-South Showcase Ep 4 (TV taping)",mult=1,gate=13600,logged=4545,  # 1,700 at $8 projection (estimate)
  people=["Scott Taylor","Stan Hansen","Dan Spivey","Paul Ellering","Rob Zakowski","The Spellbinder","Bill Dundee","Kerry Von Erich","Moondog Rex",
   "Kevin Von Erich","Terry Funk","Jeff Jarrett","Ric Flair","Scott Steiner","Tully Blanchard","Steve Austin","Missy Hyatt","Eddie Gilbert",
   "Terri Power","Miss Texas","Eric Embry","Brian Christopher","Jim Powers","Eddie Guerrero","Brickhouse Brown","Diamond Studd"],
  extra={"Red Tyler":15,"Alan Martin":15}),
 dict(p="gwf",d="1991-08-14",show="ESPN · Major League Wrestling Ep 13 (taped 8/9, Dallas Sportatorium)",mult=1,gate=0,logged=2688,  # air slot, no gate; Sherri, Somers and Perez's taped inserts not paid
  people=["Axl Rotten","Randy Rhodes","Stevie Ray","Booker T","Duane Gill","Rip Rogers","Brian Adias","Stan Lane","Jim Cornette","Terry Garvin",
   "Adrian Street","The Patriot"]),
 dict(p="gwf",d="1991-08-15",show="ESPN · Major League Wrestling Ep 14 (taped 8/9, Dallas Sportatorium)",mult=1,gate=0,logged=2163,  # air slot, no gate; Adias and Perez's taped inserts not paid
  people=["Rip Rogers","Billy Black","Rasta the Voodoo Man","Duane Gill","Terry Garvin","Adrian Street","Stan Lane","Jim Cornette",
   "Chris Walker","Steve Simpson"]),
 dict(p="asw",d="1991-08-14",show="Ayr · Holiday camp tour, Show 9",mult=1,gate=5000,logged=2060,
  people=["Tony St. Clair","Hector Guerrero","Doc Dean","Bruce Hart","Dan Kroffat","Dory Funk Jr.","Fit Finlay","Dave Taylor",
   "Bob Backlund","Johnny Saint","Steve Regal","Kendo Nagasaki","Big Daddy"]),
 dict(p="cmll",d="1991-08-14",show="Acapulco · Miércoles (Arena Coliseo Acapulco)",mult=1,gate=27000,logged=9500,  # 2,500 at $10.80 (estimate)
  people=["Toshiyo Yamada","Xóchitl Hamada","La Diabólica","Neftaly","Blue Panther","Negro Casas","Tony Arce","Vulcano","Universo 2000","Ángel Azteca",
   "Satánico","MS-1","Masakre","El Brazo","Brazo De Oro","Brazo De Plata","Konnan","Atlantis","Rayo De Jalisco Jr","Cien Caras","Máscara Año 2000","Sangre Chicana"]),
 dict(p="twa",d="1991-08-15",show="Allentown, PA · Title tournament semifinals (Agricultural Hall)",mult=1,gate=10800,logged=3300,  # 900 at $12 (estimate); Malenko and Combs at their FMW rates
  people=["Mr. Sandman","Billy Joe Travis","Debbie Malenko","Debbie Combs","Chris Candido","Tammy Lynn Sytch","J.T. Smith","Ron Harris","Don Harris",
   "Bob Armstrong","Buddy Landell","Bam Bam Bigelow","Bunkhouse Buck","Al Snow","Action Jackson"]),
 dict(p="uswa",d="1991-08-13",show="Louisville · House show (Louisville Gardens)",mult=1,gate=15000,logged=3135,  # 1,500 at $10 projection (estimate)
  people=["Eddie Guerrero","Rob Zakowski","Sam Houston","Nightmare Danny Davis","Brian Christopher","Doug Gilbert","Stan Hansen","Dan Spivey","Paul Ellering",
   "Jim Powers","Scott Taylor","Honky Tonk Man","Robert Fuller","Mark Canterbury","Rex King","Tom Prichard","Kerry Von Erich","Eric Embry","Tojo Yamamoto",
   "Miss Texas","Terri Power","Ric Flair","Jeff Jarrett","Chris Adams","Kevin Von Erich"]),
 dict(p="gwf",d="1991-08-13",show="ESPN · Major League Wrestling Ep 12 (taped 8/9, Dallas Sportatorium)",mult=1,gate=0,logged=2638,  # air slot, no gate; Al Perez's taped insert not paid
  people=["Doug Somers","Sensational Sherri","Gary Young","Stan Lane","Jim Cornette","Jimmy James","Adrian Street","Jerry Lynn","John Hawk","Pvt. Terry Daniels",
   "The Patriot","Big Bully Busick"]),
 dict(p="fmw",d="1991-08-03",show="Tsu · Summer tour",mult=1,gate=36696,logged=8640,
  people=["Masashi Honda","Yukihide Ueno","Combat Toyoda","Eriko Tsuchiya","Megumi Kudo","Yukie Nabeno",
   "Katsuji Ueda","The Shooter","Leon Spinks","Boris Gogichashvili","Kevin Sullivan","Sambo Asako",
   "Sabu","The Sheik","Tarzan Goto","The Gladiator","Atsushi Onita","Mitsuhiro Matsunaga","Mr. Pogo","Horace Boulder"]),
 dict(p="fmw",d="1991-08-04",show="Nagoya · Summer tour final (Nagoya Racecourse)",mult=1,gate=27660,logged=6280,  # Starr no-showed (not paid); Kurtanidze subbed
  people=["Masashi Honda","Yukihide Ueno","Koba Kurtanidze","Jimmy Backlund","Yuki Morimatsu","Kumiko Matsuda",
   "Kevin Sullivan","Katsuji Ueda","Sabu","Akihito Ichihara","Tarzan Goto","Mitsuhiro Matsunaga",
   "Atsushi Onita","Ricky Fuji","Sambo Asako","Mr. Pogo","Horace Boulder","The Gladiator"]),
 dict(p="twa",d="1991-08-03",show="Philadelphia · Summer Sizzler II (Penn Hall)",mult=1,gate=11400,logged=3575,  # Bennett paid at her FMW rate
  people=["Buddy Landell","Mr. Sandman","J.T. Smith","Billy Joe Travis","Reggie Bennett","Debbie Combs","Action Jackson",
   "Bunkhouse Buck","Al Snow","Chris Candido","Tammy Lynn Sytch","Bam Bam Bigelow","Bad News Brown","Austin Idol"]),
 dict(p="cmll",d="1991-08-04",show="Mexico City · Domingos de Coliseo (Arena Coliseo)",mult=1,gate=42120,logged=10400,
  people=["Mascarita Sagrada","Octagoncito","Aguilita Solitaria","Espectrito","Pierrothito","Pequeño Goliath",
   "Toshiyo Yamada","Xóchitl Hamada","Neftaly","La Diabólica",
   "Negro Casas","Felino","Sangre Chicana","Satánico","MS-1","Pierroth Jr",
   "Volador","El Hijo Del Santo","Jerry Estrada","Art Barr",
   "Atlantis","Rayo De Jalisco Jr","Octagón","Cien Caras","Máscara Año 2000","Universo 2000"]),
 dict(p="cmll",d="1991-08-09",show="Mexico City · Viernes Espectacular, Televisa taping (Arena México)",mult=1,gate=209250,logged=13150,  # 15,500 at $13.50 (estimate)
  people=["Mascarita Sagrada","Octagoncito","Aguilita Solitaria","Espectrito","Pierrothito","Pequeño Goliath",
   "Pantera Sureña","Neftaly","Toshiyo Yamada","Lola González",
   "Volador","Ultimo Dragón","Atlantis","Art Barr","Jerry Estrada","Pierroth Jr",
   "Máscara Año 2000","Universo 2000","Black Magic","Sangre Chicana","Ángel Azteca","Rayo De Jalisco Jr",
   "Eddie Guerrero","Chavo Guerrero","Fuerza Guerrera",*BRAZOS,
   "Konnan","Octagón","El Dandy","Cien Caras","Masakre","Satánico"]),
 dict(p="gwf",d="1991-08-09",show="ESPN · Major League Wrestling Ep 10 (taped 8/2, Dallas Sportatorium)",mult=1,gate=0,logged=1900,  # air slot, no gate
  people=["John Hawk","Billy Black","Rasta the Voodoo Man","The Zebra Kid","The Patriot","Adrian Street","Terry Garvin","Al Perez"]),
 dict(p="gwf",d="1991-08-09",show="Dallas · Global Dome TV taping (Red Zone Ep 3 exclusives + dark main)",mult=1,gate=11200,logged=2000,  # 1,600 at $7 (estimate)
  people=["Jerry Lynn","Barry Horowitz","Big Bully Busick","Randy Rhodes","Al Perez","Gary Young","Chris Walker","Steve Simpson","Booker T","Stevie Ray"]),
 dict(p="cmll",d="1991-08-11",show="Mexico City · Domingos (Arena México)",mult=1,gate=85500,logged=13600,  # 9,500 at $9 (estimate)
  people=["Mascarita Sagrada","Octagoncito","Justicierito","Espectrito","MS 1/2","Fuercita Guerrera",
   "Toshiyo Yamada","Xóchitl Hamada","Lady Apache","Pantera Sureña","La Diabólica","Neftaly",
   "Blue Panther","Negro Casas","Felino","Art Barr","Jerry Estrada","Jaque Mate",
   "Ángel Azteca","Rayo De Jalisco Jr","Brazo De Plata","Sangre Chicana","Máscara Año 2000","Black Magic",
   "Octagón","Volador","Ultimo Dragón","Masakre","Satánico","MS-1",
   "Konnan","Atlantis","Brazo De Oro","Cien Caras","Universo 2000","Pierroth Jr"]),
 dict(p="gwf",d="1991-08-11",show="Wichita · House show (Century II Exhibition Hall)",mult=1,gate=8800,logged=4313,  # 1,100 at $8 (estimate)
  people=["Jerry Lynn","Brian Adias","Doug Somers","Randy Rhodes","Sensational Sherri","Big Bully Busick","Billy Black",
   "Stan Lane","Jim Cornette","Pvt. Terry Daniels","Chris Walker","Steve Simpson","Gary Young","Barry Horowitz",
   "Terry Garvin","Stevie Ray","Al Perez","Jimmy James","The Patriot","Booker T"]),
 dict(p="pp",d="1991-08-11",show="Nashville · Card 4: Unfinished Business",mult=1,gate=1250,logged=800,
  people=["Ace Steel","Tony DeVito","Devon Hughes","Brian Armstrong","Glenn Gilbertti","Simon Diamond","Johnny B. Badd","Judge Dread",
   "Leatherface","Paul Bearer","Bart Gunn","Mike Awesome","Buzz Sawyer","Lance Storm","Tatanka","Brad Armstrong","Bobby Duncum Jr.",
   "Chris Jericho","Michael Modest","Bill Watts","Rocky Johnson"]),
 dict(p="cmll",d="1991-08-16",show="Mexico City · Viernes Espectacular, Televisa taping (Arena México)",mult=1,gate=189000,logged=12100,  # 14,000 at $13.50 (estimate); Satánico paid for the main event angle
  people=["Mascarita Sagrada","Octagoncito","Misteriosito","Espectrito","Piratita Morgan","Pequeño Cobarde",
   "Toshiyo Yamada","Xóchitl Hamada","Pantera Sureña","La Diabólica","Cien Caras","Brazo De Oro",
   "Eddie Guerrero","Chavo Guerrero","Fuerza Guerrera","Blue Panther","Negro Casas","Felino",
   "Ángel Azteca","Volador","Ultimo Dragón","Sangre Chicana","Jerry Estrada","Pierroth Jr",
   "Vampiro Canadiense","Art Barr","Black Magic","Konnan","Atlantis","Rayo De Jalisco Jr","Satánico"]),
 dict(p="cmll",d="1991-08-17",show="Mexico City · Sábados (Arena México)",mult=1,gate=94500,logged=12885,  # 10,500 at $9 (estimate)
  people=["Xóchitl Hamada","Lady Apache","La Diabólica","Neftaly",*BRAZOS,"Espectro Jr","Jaque Mate","Javier Cruz",
   "Ultimo Dragón","Ángel Azteca","Pierroth Jr","Jerry Estrada","Chavo Guerrero",
   "Negro Casas","Volador","Felino","Fuerza Guerrera","The Lightning Kid","Atlantis",
   "Blue Panther","Rayo De Jalisco Jr","Satánico","Vampiro Canadiense","Art Barr","Black Magic"],
  extra={"Jushin Liger":2835},extra_label="guest fee, 3% of the $94,500 gate"),
 dict(p="gwf",d="1991-08-16",show="ESPN · Major League Wrestling Ep 15 (taped 8/9, Dallas Sportatorium)",mult=1,gate=0,logged=1075,  # air slot, no gate; Sherri, Somers and Perez's taped inserts not paid
  people=["Rasta the Voodoo Man","The Zebra Kid","The Patriot","John Hawk","Rip Rogers"]),
 # 2026-12-26 (8/18 advance)
 dict(p="uswa",d="1991-08-17",show="Memphis · Championship Wrestling (WMC-TV studio, live)",mult=1,gate=0,logged=3820,
  people=["Nightmare Danny Davis", "Nightmare Ken Wayne", "Rob Zakowski", "The Spellbinder", "Jimmy Valiant", "The Masked Avenger", "Moondog Rex", "Moondog Spot", "Oliver Peters", "Alan Martin", "Mark Canterbury", "Sweet Daddy Falcone", "Doug Gilbert", "Brickhouse Brown", "Chris Adams", "Jim Powers", "Steve Austin", "Missy Hyatt", "Eddie Gilbert", "Terri Power", "Honky Tonk Man", "Robert Fuller", "Ronnie P. Gossett", "Jerry Lawler", "Dirty White Boy", "Rex King", "The Dirty White Girl", "Sam Houston", "Brian Christopher", "Bill Dundee", "Scott Steiner", "Tully Blanchard", "Jeff Jarrett", "Ric Flair"]),
 dict(p="uswa",d="1991-08-17",show="Dallas · Echoes of Glory (Reunion Arena)",mult=3,gate=320000,logged=76035,
  main=[(0.12, ['Bret Hart', 'Kerry Von Erich'])],semi=[(0.06, ['Scott Steiner', 'Tully Blanchard', 'Stan Hansen', 'Dan Spivey'])],
  people=["Eddie Guerrero", "Scott Taylor", "Diamond Studd", "Brickhouse Brown", "Rob Zakowski", "The Spellbinder", "Sam Houston", "Doug Gilbert", "Mark Canterbury", "Robert Fuller", "Moondog Rex", "Moondog Spot", "Honky Tonk Man", "Eric Embry", "Tom Prichard", "Miss Texas", "Tojo Yamamoto", "Rex King", "Dirty White Boy", "Ronnie P. Gossett", "The Dirty White Girl", "Brian Christopher", "Bill Dundee", "Ric Flair", "Jeff Jarrett", "Terry Funk", "Kevin Von Erich", "Steve Austin", "Missy Hyatt", "Eddie Gilbert", "Scott Steiner", "Tully Blanchard", "Stan Hansen", "Dan Spivey", "Paul Ellering", "Andre the Giant", "Bret Hart", "Kerry Von Erich"]),
 dict(p="fmw",d="1991-08-17",show="Tosu · FMW & Rock in Tosu (whole festival)",mult=1,gate=578652,logged=8190,
  people=["Masashi Honda", "Koba Kurtanidze", "Akihito Ichihara", "Yukihide Ueno", "Kevin Sullivan", "Mark Starr", "Sabu", "Ricky Fuji", "Mitsuhiro Matsunaga", "The Sheik", "Katsuji Ueda", "Leon Spinks", "Combat Toyoda", "Eriko Tsuchiya", "Tarzan Goto", "Big Titan", "Atsushi Onita", "Mr. Pogo"]),
 dict(p="cmll",d="1991-08-18",show="Monterrey · Supercard (Arena Monterrey)",mult=1,gate=96000,logged=12130,
  people=["Octagoncito", "Aguilita Solitaria", "Pierrothito", "Pequeño Goliath", "Toshiyo Yamada", "Neftaly", "Blue Panther", "Negro Casas", "Felino", "Masakre", "MS-1", "Espectro Jr", "Volador", "Jerry Estrada", "Pierroth Jr", "Eddie Guerrero", "Chavo Guerrero", "Fuerza Guerrera", "Ultimo Dragón", "The Lightning Kid", "Konnan", "Cien Caras", "Máscara Año 2000", "Universo 2000"],extra={"Jushin Liger": 2880},extra_label="guest fee, 3% of the $96,000 gate"),
 dict(p="gwf",d="1991-08-16",show="Dallas · Global Dome TV taping (Red Zone Ep 4: North American title final)",mult=1,gate=13300,logged=2525,
  people=["Universo 2000", "Joe Malenko", "Jerry Lynn", "Randy Rhodes", "Big Bully Busick", "Pvt. Terry Daniels", "Chris Walker", "Steve Simpson", "Jimmy James", "The Zebra Kid", "Al Perez", "Doug Somers", "Sensational Sherri", "Terry Garvin"]),
 dict(p="gwf",d="1991-08-17",show="Ada · House show (Kerr Activities Center)",mult=1,gate=5600,logged=4288,
  people=["Brian Adias", "Barry Horowitz", "Big Bully Busick", "Jimmy James", "Jerry Lynn", "Adrian Street", "Doug Somers", "Sensational Sherri", "Pvt. Terry Daniels", "Booker T", "Randy Rhodes", "Stan Lane", "Jim Cornette", "John Hawk", "Chris Walker", "Stevie Ray", "Terry Garvin", "The Patriot", "Rip Rogers", "Al Perez"]),
 # 2026-12-31 (8/20 advance)
 dict(p="uswa",d="1991-08-19",show="Memphis · Coliseum card (Mid-South Coliseum)",mult=1,gate=29000,logged=4685,
  people=["Eddie Guerrero", "Rob Zakowski", "Diamond Studd", "Brickhouse Brown", "Jim Powers", "The Spellbinder", "Brian Christopher", "Scott Taylor", "Bill Dundee", "Mark Canterbury", "Robert Fuller", "Moondog Rex", "Moondog Spot", "Honky Tonk Man", "Dirty White Boy", "Rex King", "Ronnie P. Gossett", "The Dirty White Girl", "Nightmare Danny Davis", "Nightmare Ken Wayne", "Scott Steiner", "Tully Blanchard", "Bret Hart", "Doug Gilbert", "Steve Austin", "Missy Hyatt", "Sam Houston", "Jeff Jarrett", "Jimmy Valiant", "Jerry Lawler", "Eric Embry", "Miss Texas", "Tojo Yamamoto", "Terry Funk", "Kevin Von Erich", "Ric Flair"]),
 dict(p="gwf",d="1991-08-19",show="ESPN · Major League Wrestling Ep 16 (taped 8/16, Dallas Sportatorium)",mult=1,gate=0,logged=1925,  # air slot, no gate; Perez's taped insert not paid; Cory Guthrie isn't on the pay scale
  people=["The Patriot", "Jimmy James", "Adrian Street", "Pvt. Terry Daniels", "Booker T", "Stevie Ray", "Duane Gill", "Doug Somers", "Sensational Sherri", "Brian Adias"]),
 # 2027-01-02 (8/21 advance)
 dict(p="uswa",d="1991-08-20",show="Louisville · House show (Louisville Gardens)",mult=1,gate=17000,logged=4230,
  people=["Eddie Guerrero", "Scott Taylor", "Nightmare Danny Davis", "Nightmare Ken Wayne", "The Spellbinder", "Rob Zakowski", "Sam Houston", "Sweet Daddy Falcone", "Moondog Rex", "Moondog Spot", "Honky Tonk Man", "Mark Canterbury", "Robert Fuller", "Chris Adams", "Jimmy Valiant", "Steve Austin", "Missy Hyatt", "Doug Gilbert", "Bret Hart", "Jim Powers", "Ric Flair", "Jeff Jarrett", "Brickhouse Brown", "Diamond Studd", "Jerry Lawler", "Dirty White Boy", "Rex King", "Ronnie P. Gossett", "The Dirty White Girl", "Terry Funk", "Kevin Von Erich", "Tom Prichard", "Miss Texas"]),
 dict(p="twa",d="1991-08-20",show="Philadelphia, PA · Spot show (Original Sports Bar)",mult=1,gate=1600,logged=3650,  # Idol paid for the angle
  people=["Bob Armstrong", "Bunkhouse Buck", "Reggie Bennett", "Debbie Combs", "J.T. Smith", "Buddy Landell", "Al Snow", "Mr. Sandman", "Bam Bam Bigelow", "Bad News Brown", "Austin Idol", "Chris Candido", "Tammy Lynn Sytch", "Action Jackson"]),
 dict(p="gwf",d="1991-08-20",show="ESPN · Major League Wrestling Ep 17 (taped 8/16, Dallas Sportatorium)",mult=1,gate=0,logged=1588,  # air slot, no gate; taped inserts not paid; Edward James isn't on the pay scale
  people=["Barry Horowitz", "Randy Rhodes", "Stan Lane", "Jim Cornette", "Billy Black", "Axl Rotten", "Brian Adias", "Rip Rogers"]),
 dict(p="gwf",d="1991-08-21",show="ESPN · Major League Wrestling Ep 18 (taped 8/16, Dallas Sportatorium)",mult=1,gate=0,logged=1325,  # air slot, no gate; taped inserts and local talent not paid
  people=["John Hawk", "Adrian Street", "Barry Horowitz", "Chris Walker", "Steve Simpson", "Booker T", "Stevie Ray"]),
]

# ---- Salaried promotions (WWF, WCW): salary accrues day by day through the world date.
MONTH = "1991-07"; DAYS_IN_MONTH = 31
SALARY_START = {"Tom Zenk": 11, "Colonel Mustafa": 25, "Joey Maggs": 26}   # day of the month a salary starts (signed mid-month)
# On the pay scale but gone mid-month: the salary stops on this day (keep the row in CONTRACTS until the month is closed).
SALARY_END = {
 "wcw": {"Sting": ("1991-07-19", "left for New Japan")},   # Sean, 2026-11-26: stop it at 7/19
}
# Monthly deals at a per-tour promotion: from `start` the wrestler is paid `month` a month plus `year_fee` a year
# (both day by day, like WWF and WCW salaries) in place of his tour fee. Before `start` the tour fee counts at
# `tour_rate` (CONTRACTS now carries the monthly figure), and the rest of that tour isn't owed.
MONTHLY_DEALS = {
 "njpw": {"Sting 1992": dict(month=25000, year_fee=10000, start="1991-07-30", tour_rate=15000,
                             why="full-time; matches his WCW salary")},   # Sean, 2026-11-26; start date 7/30 per Sean
}
# Salaries that ended mid-month (quit or released): no longer on the pay scale, paid day by day to the last day.
SALARY_ENDED = {
 "wcw": {"Kevin Sullivan": dict(rate=5000, tier="C", last="1991-07-08", why="quit after Columbus"),
         "Black Bart": dict(rate=3000, tier="D", last="1991-08-18", why="contract not renewed")},   # Sean, 2026-11-26
}
NOT_ON_SCALE = ["Sting (WCW, NJPW): WCW's $25,000 a month stops at 7/19, when he left. He's on his $15,000 Summer Crush tour fee to 7/29. From 7/30 New Japan pays him the same $25,000 a month plus a $10,000 a year talent fee, in place of the tour fee",
 "Kevin Sullivan (WCW): paid his $5,000 a month salary for 7/1 to 7/8, the day he quit",
 "Rob Zakowski (USWA): re-signed 7/22 at $45 an appearance (was $30) with $300 a week guaranteed for 40 cards; a week his USWA pay comes in under $300 is topped up once the week is over"]

# ---- Left a per-appearance promotion: the row is off the pay scale (CONTRACTS), but the dates worked still pay this rate.
# When somebody leaves, move the row here instead of just deleting it. (tier, rate per appearance)
FORMER_RATES = {
 "uswa": {"Dutch Mantell": ("B", 110), "Dennis Condrey": ("C", 85), "Scotty Flamingo": ("C", 75), "Toshiaki Kawada": ("C", 75),
          "Dick Slater": ("C", 60), "Jamie Dundee": ("D", 50), "Tony Williams": ("E", 30)},
}

# ---- Rate changes: shows before the date pay the old base rate (CONTRACTS has the new one).
RATE_BEFORE = {
 "uswa": {"Rob Zakowski": ("1991-07-22", 30),   # re-signed 7/22/91 at $45 (was $30). Sean, 2026-11-26.
          "Terry Funk": ("1991-08-11", 275), "Eddie Gilbert": ("1991-08-11", 175)},   # re-signed after Memphis TV 8/10/91, 52 cards, $600 = just under Flair's $625 (Sean, 2026-12-19)
 "wcw": {"Big Josh": ("1991-08-13", 3000)},   # re-signed 8/13/91, 45 cards, 3% raise to $3,090 a month (Sean, 2026-12-22)
 "njpw": {"Kokina": ("1991-08-19", 5000)},   # re-signed 8/19/91, 26 cards, 5% raise to $5,250 (Sean, 2026-12-30)
 "fmw": {"Combat Toyoda": ("1991-07-27", 400)},   # gave notice; the office doubled her pay to $800 to keep her, from 7/27. Sean, 2026-11-30.
}

# ---- Rates for wrestlers who worked the cards before July 1991 but aren't on the roster's CONTRACTS list.
# Used only for those earlier cards (career totals); they don't appear on the Finance tab's contracts table.
# Sean approved this list on 2026-11-26. (tier, rate per appearance)
EARLY_RATES = {
 "uswa": {
  "Davey Boy Smith": ("B", 175), "Rick Steiner": ("B", 150), "Greg Valentine": ("B", 150),
  "Mitsuharu Misawa": ("B", 125), "Dick Murdoch": ("B", 125), "Bobby Eaton": ("B", 110), "Dustin Rhodes": ("B", 110),
  "Jim Neidhart": ("C", 90), "Ax": ("C", 85), "Smash": ("C", 85), "Crush": ("C", 85),
  "Bushwhacker Butch": ("C", 75), "Bushwhacker Luke": ("C", 75), "Action Jackson": ("C", 60),
  "Billy Joe Travis": ("C", 60), "Jeff Gaylord": ("C", 60), "Art Barr": ("C", 60),
  "Haruka Eigen": ("D", 40), "Duane Gill": ("E", 25), "Jan Vang": ("E", 25), "Lino Ingram": ("E", 25)},
 "pp": {"Glenn Gilbertti": ("C", 20), "Mike Quackenbush": ("C", 20), "Tony DeVito": ("C", 20)},
}

# ---- Cards that ran before the tracker's first month (lifetime.json "first", July 1991). Sean, 2026-11-26: a wrestler's
# earnings count every show they were on since the promotion's first card on its official site. build.py pays these
# cards into career totals only (this month's pay and the Finance tabs don't change). Who wrestled on each card comes
# from the Talent File engine (hist_cards.js), so the paid cards are the ones counted as Matches on the Talent File.
# Each appearance pays the wrestler's base rate (CONTRACTS, or RATE_BEFORE) × the card's class below; one appearance
# per card, however many matches. Main-event and semi-main gate cuts are paid where the card's gate is known
# (EARLY_GATES, or a $ figure on the site's card) or estimated from attendance (EARLY_ATTENDANCE); the main event is
# the card's last match, the semi-main the one before.
# Managers and announcers aren't named in the old results, so they aren't paid for these cards.
EARLY_SUPERSHOWS = {   # USWA's named specials at the Mid South Coliseum
 "Unified Title Tournament", "Grave Consequences", "Thanksgiving Thunder 1990", "Gauntlet For The Gold", "Fully Loaded",
 "International Incident", "The Three Way Dance", "Slamboree"}
def EARLY_CLASS(c):
  """(class, multiplier, main-event cut, semi-main cut) for a card before the tracker; None if the promotion isn't paid per card."""
  p, t, city, d = c["p"], c["type"], c["city"], c["d"]
  if p == "uswa":   # CONTRACTS.uswa classes
    if any(t == x or t.startswith(x + " ·") for x in EARLY_SUPERSHOWS): return ("Supershow", 3, 0.12, 0.06)
    if "Friday Night Fights" in t or "Friday Night Fights" in city: return ("Arena show", 2, 0.10, 0.05)
    if t.startswith("Championship TV") and d >= "1991-06-01": return ("Arena show", 2, 0.10, 0.05)   # live from the Mid South Coliseum from 6/1/91
    if city.split(",")[0] in ("Memphis", "Louisville") or city.startswith("Dallas"): return ("Arena show", 2, 0.10, 0.05)
    return ("TV taping / spot show", 1, 0, 0)   # studio Championship TV, Worldwide, Evansville, Jonesboro, Galveston, Nashville
  if p == "twa":    # CONTRACTS.twa classes
    if city.startswith("Philadelphia"): return ("Philadelphia home show / supercard", 1.25, 0.05, 0)
    return ("Spot show", 1, 0, 0)
  if p in ("pp", "asw", "cmll", "fmw"): return ("Card", 1, 0, 0)
  return None   # salaried (WWF, WCW) and per-tour (AJPW, NJPW) promotions aren't paid per card
EARLY_GATES = {   # gates printed on the official USWA pages (the other old pages give attendance only, see EARLY_ATTENDANCE)
 ("uswa", "MEMPH-15"): 66573, ("uswa", "CHAMPI-5"): 45000, ("uswa", "CHAMPI-2"): 53250, ("uswa", "CHAMPI-1"): 78000,
 ("uswa", "FRIDAY_N"): 46000, ("uswa", "WORLDW-3"): 3200, ("uswa", "FRIDAY-1"): 17112}
# Gates estimated from attendance (Sean, 2026-11-26): where an old USWA page gives the attendance but no gate, the gate
# is the attendance × the average ticket that the printed gates show for the city: Memphis $11 (6/1, 6/22 and 6/29/91),
# Louisville $10 (6/28/91), Nashville $12 (6/21/91) and Dallas $11 (the 7/20/91 Sportatorium card, the first printed there).
# Supershows use the $13 all-seats price printed for the 10/8/90 supershow. build.py marks these gates as estimates.
EARLY_TICKET = {"Memphis": 11, "Louisville": 10, "Nashville": 12, "Dallas": 11, "Supershow": 13}
EARLY_ATTENDANCE = {   # official page: (attendance, city)
 "MEMPH-1A": (1200, "Memphis"), "LOUIS-15": (550, "Louisville"), "MEMPH-19": (1700, "Memphis"), "LOUIS-14": (795, "Louisville"),
 "MEMPH-18": (2300, "Memphis"), "LOUIS-13": (811, "Louisville"), "MEMPH-17": (1923, "Memphis"), "LOUIS-12": (1010, "Louisville"),
 "MEMPH-16": (1432, "Memphis"), "LOUIS-11": (2500, "Louisville"), "LOUIS-10": (1100, "Louisville"), "MEMPH-14": (4500, "Memphis"),
 "LOUISV-F": (984, "Louisville"), "MEMPH-13": (3900, "Memphis"), "LOUISV-E": (2000, "Louisville"), "MEMPH-12": (4500, "Memphis"),
 "LOUISV-D": (1932, "Louisville"), "MEMPH-11": (3500, "Memphis"), "LOUISV-C": (2302, "Louisville"), "MEMPH-10": (2700, "Memphis"),
 "LOUISV-B": (1900, "Louisville"), "MEMPHI-F": (4200, "Memphis"), "THANKSGI": (6000, "Memphis"), "MEMPHI-E": (6500, "Memphis"),
 "LOUISV-A": (1650, "Louisville"), "MEMPHI-D": (8126, "Memphis"), "LOUISV-9": (1721, "Louisville"), "MEMPHI-C": (9126, "Memphis"),
 "MEMPHI-B": (9600, "Memphis"), "MEMPHI-A": (9750, "Memphis"), "GAUNTLET": (10085, "Memphis"), "MEMPHI-9": (6600, "Memphis"),
 "LOUISV-8": (1800, "Louisville"), "MEMPHI-8": (7600, "Memphis"), "LOUISV-7": (1450, "Louisville"), "MEMPHI-7": (8600, "Memphis"),
 "LOUISV-6": (1645, "Louisville"), "MEMPHI-6": (6000, "Memphis"), "LOUISV-5": (1001, "Louisville"), "MEMPHI-5": (6815, "Memphis"),
 "LOUISV-4": (2000, "Louisville"), "MEMPHI-4": (10085, "Memphis"), "LOUISV-3": (950, "Louisville"), "MEMPHI-3": (5800, "Memphis"),
 "LOUISV-2": (700, "Louisville"), "DALLAS__": (4000, "Dallas"), "LOUISV-1": (2000, "Louisville"), "MEMPHI-2": (6500, "Memphis"),
 "MEMPHI-1": (8624, "Memphis"), "MEMPHIS_": (6500, "Memphis"), "FRIDAY-2": (2381, "Louisville"), "SLAMBORE": (5200, "Memphis"),
 "CHAMPI-4": (4000, "Memphis"), "CHAMPI-3": (4500, "Memphis")}
def EARLY_EST(p, link, cls):
  """(estimated gate, attendance, average ticket) for a USWA card whose page gives attendance but no gate; None otherwise."""
  if p != "uswa" or link not in EARLY_ATTENDANCE: return None
  att, city = EARLY_ATTENDANCE[link]; tix = EARLY_TICKET["Supershow" if cls == "Supershow" else city]
  return (att * tix, att, tix)

# ---- Weekly guarantees: the promotion tops a wrestler's pay up to `week` for every pay week (Monday to Sunday)
# from `start`, until `cards` appearances are used. A week counts once the world date is past its Sunday,
# and is paid in the month its Sunday falls in. `carry`: {"YYYY-MM-DD" (that Sunday): $} for show pay that
# week already earned in the month before (fill it in when a new month's SHOWS list starts).
GUARANTEES = {
 "uswa": {"Rob Zakowski": dict(week=300, start="1991-07-22", cards=40, carry={})},   # Sean, 2026-11-26
}

# ---- One-off bonuses: (promo, date, label, {name: amount})
BONUSES = [
 ("wwf","1991-07-14","WrestleFest '91 main-event bonus (5% of the $1,027,140 gate, split 2 ways)",
  {"Hulk Hogan":25678.5,"Sgt. Slaughter":25678.5}),
 ("wcw","1991-07-14","Great American Bash main-event bonus (5% of the $126,000 gate, split 2 ways)",
  {"Lex Luger":3150,"Barry Windham":3150}),
]

# ---- Japan: one fee per tour, earned day by day from the first night to the last
# (start, end, label). The part not yet earned shows as "due". Sean, 2026-11-23.
TOURS = {"ajpw":("1991-07-01","1991-07-27","Summer Action Series tour fee"),
         "njpw":("1991-07-04","1991-07-30","Summer Crush '91 tour fee")}

# ---- Tour wrestlers switched to per-appearance pay (taken out of the tour fee).
# rate per night worked; add each night once it has run.
PER_NIGHT = {
 "njpw": {
  # Sean, 2026-11-29: Inoki (founder, select dates) is an A-tier competitor paid per night, $2,500 a date.
  # Add each night once it has run. Sumo Hall 7/30 (vs. Mutoh) is booked.
  "Antonio Inoki": (2500, [("1991-07-04","Korakuen Hall · Night 1"),("1991-07-05","Niigata · Night 2"),
     ("1991-07-22","Sendai · Night 9"),("1991-07-30","Sumo Hall · Summer Crush final")]),
  # Sean, 2026-11-29: Young Lions signed 7/25 are paid per night, $275 a date ($3,000 tour fee ÷ 11).
  # Both debut at Sumo Hall 7/30; add the night once it has run.
  "Osamu Nishimura": (275, [("1991-07-30","Sumo Hall · Summer Crush final"),("1991-08-01","Korakuen Hall · Road to the G1 Climax"),("1991-08-10","Ryogoku Kokugikan · G1 Climax Night 3"),("1991-08-11","Ryogoku Kokugikan · G1 Climax Final")]),
  "Michiyoshi Ohara": (275, [("1991-07-30","Sumo Hall · Summer Crush final"),("1991-08-01","Korakuen Hall · Road to the G1 Climax"),("1991-08-10","Ryogoku Kokugikan · G1 Climax Night 3")]),
  # Sean, 2026-12-07: UWA talent signed 8/1 for 20 cards, per appearance at $636 a date
  # (Jim Neidhart's $7,000 tour fee ÷ 11). Add each night once it has run.
  "Canek": (636, [("1991-08-09","Ryogoku Kokugikan · G1 Climax Night 2"),("1991-08-11","Ryogoku Kokugikan · G1 Climax Final")]),
  "Villano III": (636, [("1991-08-01","Korakuen Hall · Road to the G1 Climax"),("1991-08-07","Nagoya · G1 Climax Night 1"),("1991-08-10","Ryogoku Kokugikan · G1 Climax Night 3"),("1991-08-11","Ryogoku Kokugikan · G1 Climax Final")]),
  "Villano IV": (636, [("1991-08-01","Korakuen Hall · Road to the G1 Climax"),("1991-08-07","Nagoya · G1 Climax Night 1"),("1991-08-10","Ryogoku Kokugikan · G1 Climax Night 3"),("1991-08-11","Ryogoku Kokugikan · G1 Climax Final")]),
  "Villano V": (636, [("1991-08-07","Nagoya · G1 Climax Night 1"),("1991-08-10","Ryogoku Kokugikan · G1 Climax Night 3"),("1991-08-11","Ryogoku Kokugikan · G1 Climax Final")]),
  "Dr. Wagner Jr.": (636, [("1991-08-09","Ryogoku Kokugikan · G1 Climax Night 2")]),
  "Negro Navarro": (636, [("1991-08-09","Ryogoku Kokugikan · G1 Climax Night 2")]),
  "Solar I": (636, [("1991-08-10","Ryogoku Kokugikan · G1 Climax Night 3")]),
  "Super Muneco": (636, [("1991-08-10","Ryogoku Kokugikan · G1 Climax Night 3")]),
 },
 "wwf": {
  # Sean, 2026-12-12: SWS imports on joint-tour deals (5 cards) for the WWF/SWS Japan tour are paid per
  # appearance by the WWF. Tenryu, Kitao and SATO stay on monthly salary. Add each night once it has run.
  "Great Kabuki": (800, [("1991-08-05","Takasaki · WWF/SWS Night 1"),("1991-08-09","Yokohama · WWF/SWS joint show")]),
  "Ashura Hara": (800, [("1991-08-05","Takasaki · WWF/SWS Night 1"),("1991-08-09","Yokohama · WWF/SWS joint show")]),
  "Samson Fuyuki": (636, [("1991-08-05","Takasaki · WWF/SWS Night 1"),("1991-08-09","Yokohama · WWF/SWS joint show")]),
  "Takashi Ishikawa": (636, [("1991-08-05","Takasaki · WWF/SWS Night 1"),("1991-08-09","Yokohama · WWF/SWS joint show")]),
  "Kendo Nagasaki (SWS)": (500, [("1991-08-05","Takasaki · WWF/SWS Night 1"),("1991-08-09","Yokohama · WWF/SWS joint show")]),
  "Shunji Takano": (500, [("1991-08-05","Takasaki · WWF/SWS Night 1"),("1991-08-09","Yokohama · WWF/SWS joint show")]),
 },
 "ajpw": {
  # Kawada gave notice 7/13; last date Okayama 7/15. Sean, 2026-11-11: paid per appearance, not the tour fee.
  # $1,000 a night = his $14,000 tour fee ÷ 14 nights. Okayama 7/15 was his last night (6 total).
  "Toshiaki Kawada": (1000, [("1991-07-03","Chiba · Night 2"),("1991-07-07","Niigata · Night 4"),
     ("1991-07-09","Kanazawa · Night 5"),("1991-07-11","Nagoya · Night 6"),("1991-07-13","Hiroshima · Night 7"),
     ("1991-07-15","Okayama · Night 8")]),
 },
}

# ---- Champions' pool (Sean, 2026-11-26): 3% of every card's gate is split evenly among the champions on that card
# (each member of a tag team counts as one). On top of all other pay, in every promotion. pool.py does the work;
# who held what comes from data/titles.js, who worked the card from SHOWS above or the card's results.
POOL = dict(pct=0.03, guests=False)   # guests=True would also pay other promotions' champions who work the card
POOL_TEAMS = {   # title-history team name -> the members the tracker pays
 "The Steiner Brothers": ["Scott Steiner", "Rick Steiner"], "Scott Steiner & Tully Blanchard": ["Scott Steiner", "Tully Blanchard"],
 "The Nasty Boys": ["Brian Knobbs", "Jerry Sags"], "The Legion of Doom": ["Road Warrior Hawk", "Road Warrior Animal"],
 "The Fabulous Freebirds": ["Michael Hayes", "Jimmy Garvin"],
 "Misawa & Kawada": ["Mitsuharu Misawa", "Toshiaki Kawada"], "Miracle Violence Connection": ["Steve Williams", "Terry Gordy"],
 "The Can-Am Express": ["Doug Furnas", "Dan Kroffat"],
 "Hase & Sasaki": ["Hiroshi Hase", "Kensuke Sasaki"], "Hirata & Hashimoto": ["Junji Hirata", "Shinya Hashimoto"],
 "Volador & El Hijo del Santo": ["Volador", "El Hijo del Santo"],
}
POOL_NAMES = {"Riki Choshu": "Riki Chōshu"}   # title-history spelling -> tracker spelling
# How a champion is named in a card's match and segment lines (promotions with no SHOWS list). Default: the full name.
# Text in brackets, like "(w/ Dan Kroffat)", doesn't count: seconds at ringside aren't working the card.
POOL_SEEN = {
 "Hulk Hogan": ["Hogan"], "Mr. Perfect": ["Perfect"],
 "Brian Knobbs": ["Nasty Boys", "Nastys", "Knobbs"], "Jerry Sags": ["Nasty Boys", "Nastys", "Sags"],
 "Road Warrior Hawk": ["Legion of Doom", "LOD", "Hawk"], "Road Warrior Animal": ["Legion of Doom", "LOD", "Animal"],
 "Sting": ["Sting"], "Lex Luger": ["Luger"], "Nikita Koloff": ["Koloff"], "Rick Rude": ["Rude"],
 "Michael Hayes": ["Freebirds", "Hayes"], "Jimmy Garvin": ["Freebirds", "Garvin"],
 "Jumbo Tsuruta": ["Jumbo", "Tsuruta"], "Mitsuharu Misawa": ["Misawa", "Super Generation"],
 "Toshiaki Kawada": ["Kawada", "Super Generation"], "Steve Williams": ["Miracle Violence", "Williams"],
 "Terry Gordy": ["Miracle Violence", "Gordy"], "Doug Furnas": ["Can-Am", "Furnas"], "Dan Kroffat": ["Can-Am", "Kroffat"],
 "Riki Chōshu": ["Chōshu", "Choshu"], "Hiroshi Hase": ["Hase"], "Kensuke Sasaki": ["Sasaki"],
 "Junji Hirata": ["Hirata"], "Shinya Hashimoto": ["Hashimoto"], "Jushin Liger": ["Liger"],
}
# Corrections to who was on a card: (promo, date): {"out": {name: why}, "in": {name: why}}
POOL_FIX = {
 ("wcw", "1991-07-20"): {"out": {"Rick Rude": "on tape only; he was on his way to All Japan's Sapporo card"}},
}

# ---- Japan tours paid by the night: each contracted wrestler earns (tour fee ÷ nights the fee is set for) for every night
# he works. New Japan's fees are set for the 11-date Summer Crush tour; the G1 Climax tour (Road to the G1 Korakuen 8/1,
# then the G1 nights) is short and part-time for many, so it's paid per night worked (2026-12-18, after AJPW/NJPW
# August finances showed no tour fees). Add each night's workers once it has run. Monthly-deal wrestlers (Sting) and
# PER_NIGHT wrestlers are skipped automatically.
NIGHT_TOURS = {"njpw": ("G1 Climax 1991 tour fee", 11, {
  "1991-08-01": ["Mil Mascaras","Dos Caras","Tony Halme","Tiger Jeet Singh","Hiroyoshi Tenzan","Shiro Koshinaka","Bam Bam Bigelow",
                 "Ken Patera","Scott Norton","Jim Neidhart","Jushin Liger","Gran Hamada","El Samurai","Norio Honaga","Junji Hirata",
                 "Shinya Hashimoto","Hiroshi Hase","Kensuke Sasaki","Tatsumi Fujinami","Masahiro Chono","Keiji Mutoh","Riki Chōshu"],
  "1991-08-07": ["Mil Mascaras","Dos Caras","Gran Hamada","Tony Halme","Hiroyoshi Tenzan","El Samurai","Norio Honaga","Jushin Liger",
                 "Osamu Kido","Shinya Hashimoto","Scott Norton","Keiji Mutoh","Tatsumi Fujinami","Masahiro Chono","Bam Bam Bigelow","Riki Chōshu"],
  "1991-08-09": ["Dos Caras","Tony Halme","Tiger Jeet Singh","Hiroyoshi Tenzan","Shiro Koshinaka","El Samurai","Norio Honaga",
                 "Akira Nogami","Jushin Liger","Tatsumi Fujinami","Shinya Hashimoto","Keiji Mutoh","Scott Norton","Bam Bam Bigelow",
                 "Masahiro Chono","Riki Chōshu"],
  "1991-08-10": ["Mil Mascaras","Kuniaki Kobayashi","El Samurai","Jushin Liger","Gran Hamada","Hiroyoshi Tenzan","Kengo Kimura","Tiger Jeet Singh",
                 "Tony Halme","Samu","Kokina","Kensuke Sasaki","Hiroshi Hase","Scott Norton","Tatsumi Fujinami","Bam Bam Bigelow","Riki Chōshu",
                 "Keiji Mutoh","Shinya Hashimoto","Masahiro Chono"],
}),
 # Summer Action Series II, 19 nights from 8/17/91 to 9/7/91: the tour fee ÷ 19 for each night worked. Giant Baba is the
 # promoter and is paid every night whether he wrestles or not, so list him on every date.
 "ajpw": ("Summer Action Series II tour fee", 19, {
  "1991-08-17": ["Doug Furnas", "Dan Kroffat", "Dory Funk Jr.", "Richard Slinger", "Dynamite Kid", "Johnny Ace", "Bobby Fulton", "Tommy Rogers", "Dean Malenko", "Tsuyoshi Kikuchi", "Perro Aguayo", "Rusher Kimura", "Haruka Eigen", "Abdullah the Butcher", "Giant Kimala II", "Terry Gordy", "Masanobu Fuchi", "Too Cold Scorpio", "Jumbo Tsuruta", "Akira Taue", "Yoshinari Ogawa", "Mitsuharu Misawa", "Kenta Kobashi", "Masao Inoue", "Giant Baba"],
  "1991-08-18": ["Masao Inoue", "Richard Slinger", "Too Cold Scorpio", "Billy Joe Travis", "Yoshinari Ogawa", "Tsuyoshi Kikuchi", "Dean Malenko", "Joe Malenko", "Akira Taue", "Masanobu Fuchi", "Tommy Rogers", "Bobby Fulton", "Abdullah the Butcher", "Giant Kimala II", "Rusher Kimura", "Perro Aguayo", "Dan Kroffat", "Doug Furnas", "Johnny Ace", "Dynamite Kid", "Mitsuharu Misawa", "Kenta Kobashi", "Dory Funk Jr.", "Terry Gordy", "Jumbo Tsuruta", "Steve Williams", "Giant Baba"],
  "1991-08-19": ["Joe Malenko", "Dean Malenko", "Richard Slinger", "Yoshinari Ogawa", "Billy Joe Travis", "Dory Funk Jr.", "Masao Inoue", "Tommy Rogers", "Bobby Fulton", "Dynamite Kid", "Johnny Ace", "Perro Aguayo", "Haruka Eigen", "Abdullah the Butcher", "Giant Kimala II", "Terry Gordy", "Dan Kroffat", "Doug Furnas", "Jumbo Tsuruta", "Akira Taue", "Masanobu Fuchi", "Mitsuharu Misawa", "Kenta Kobashi", "Tsuyoshi Kikuchi", "Giant Baba"],
})}

# ---- Month switch (8/1/1991 clock advance). July 1991 is filed in lifetime.json; the July lists above stay as the
# record. From here the tracker counts only the current MONTH: add new shows, bonuses, tours and per-night dates as
# before (in the lists above), and the filters below keep the ones dated in MONTH. At the next turnover, run the
# real advance first (it files the month), then move MONTH/DAYS_IN_MONTH on.
MONTH = "1991-08"; DAYS_IN_MONTH = 31
# Salaries paid only in months the wrestler works a date for that promotion: {promotion: {name: regex matched against
# that month's card match names}}. A month with no date pays nothing. Too Cold Scorpio signed WCW 8/7/91 at $4,000 a
# month (mid tier C), non-exclusive around his AJPW tours, paid only for months he works WCW dates (Sean, 2026-12-14).
WORKED_MONTHS_ONLY = {"wcw": {"Too Cold Scorpio": r"Scorpio"}}
SALARY_START = {"Huracan Castillo Jr.": 3, "Miguel Perez Jr.": 3}   # Caribbean Express signed WCW 8/3/91. July's mid-month starts (Zenk, Mustafa, Maggs) are done; August salaries run from the 1st
SHOWS = [s for s in SHOWS if s['d'][:7] == MONTH]
BONUSES = [b for b in BONUSES if b[1][:7] == MONTH]
TOURS = {k: v for k, v in TOURS.items() if v[1][:7] >= MONTH}
NIGHT_TOURS = {k: (lab, n, {d: w for d, w in nights.items() if d[:7] == MONTH}) for k, (lab, n, nights) in NIGHT_TOURS.items()}
PER_NIGHT = {k: {n: (r, [x for x in nights if x[0][:7] == MONTH]) for n, (r, nights) in who.items()} for k, who in PER_NIGHT.items()}
