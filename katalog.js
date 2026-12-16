// Grundkatalog: Alltagsartikel je Abteilung, Deutsch ; Französisch ; Luxemburgisch ; Emoji (optional, sonst das der Abteilung, ABT_ICO).
// „|“ trennt gleichwertige Wörter, das erste ist das übliche. Luxemburgisch nach dem LOD (lod.lu, Zenter fir
// d'Lëtzebuerger Sprooch), abgeglichen am 16.12.2026 mit Mehrzahl. Ein „?“ = nicht im LOD gefunden, von Claude —
// bitte von der Familie prüfen (Liste: docs/KATALOG-LB.md).
// Von Claude zusammengestellt (nicht aus einer fremden App übernommen). Abteilungen: ABTEILUNGEN in index.html.
// Jede Zeile ein Produkt. Leere Sprache = Feld leer lassen.
window.KATALOG = {
obst: `
Kaki;kaki;Kaki|Kakien
Litschi;litchis;Litschi|Litschien
Passionsfrucht;fruit de la passion;Passiounsfruucht|Passiounsfriichten
Papaya;papaye;Papaya|Papayaen
Kokosnuss;noix de coco;Kokosnoss|Kokosnëss;🥥
Stachelbeeren;groseilles à maquereau;Kréischel|Kréischelen
Brombeeren;mûres;Päerdsbier|Schwaarzbier
Cranberries;cranberries|canneberges;
Topinambur;topinambour;Topinambur|Topinamburen
Artischocken;artichauts;Artichaut|Artichauten
Okra;gombo;
Paksoi|Pak Choi;pak choï;;🥬
Romanasalat;romaine|laitue romaine;Réimerin|Réimerinnen;🥬
Lollo Rosso;lollo rosso;;🥬
Babyspinat;pousses d'épinards;;🥬
Salbei;sauge;Salbei|Sauge;🌿
Zitronengras;citronnelle;Zitrounegras;🌿
Chilischoten;piments|piment frais;;🌶️
Pilzmischung;mélange de champignons;;🍄
Austernpilze;pleurotes;;🍄
Shiitake;shiitaké;;🍄
Steinpilze;cèpes;;🍄
Äpfel|Apfel;pommes|pomme;Äppel|Apel;🍎
Birnen|Birne;poires|poire;Bieren|Bomm|Bommen|Klatz|Klatzen;🍐
Bananen|Banane;bananes|banane;Banann|Banannen;🍌
Orangen|Apfelsinen|Orange;oranges|orange;Orange|Orangen;🍊
Mandarinen|Clementinen;mandarines|clémentines;Mandarinnen|Mandarine|Clementine|Clementinnen;🍊
Zitronen|Zitrone;citrons|citron;Zitrounen|Zitroun;🍋
Limetten|Limette;citrons verts|limes;Limett|Limetten|Limoun|Limounen;🍋
Grapefruit;pamplemousse;Grapefruit|Grapefruiten|Pamplemousse|Pamplemoussen
Trauben|Weintrauben;raisins;Drauwen|Drauf|Gron|Gronen|Kludder|Kludderen;🍇
Erdbeeren;fraises;Äerdbieren|Äerdbier;🍓
Himbeeren;framboises;Hammbier
Heidelbeeren|Blaubeeren;myrtilles;Molbier;🫐
Johannisbeeren;groseilles;
Kirschen;cerises;Kiischten|Kirsch|Kiischt;🍒
Pflaumen|Zwetschgen;prunes|quetsches;Quetschen|Promm|Prommen|Quetsch
Mirabellen;mirabelles;Mirabellen|Mirabell
Aprikosen;abricots;Aprikosen|Aprikos
Pfirsiche|Pfirsich;pêches;Piisch|Pijen;🍑
Nektarinen;nectarines;Nektarinn|Nektarinnen;🍑
Melone|Honigmelone;melon;Dunn|Dunnen|Meloun|Melounen;🍈
Wassermelone;pastèque;Waassermeloun|Waassermelounen;🍉
Ananas;ananas;Ananas|Ananassen;🍍
Mango;mangue;Mango|Mangoen;🥭
Kiwi;kiwis|kiwi;Kiwi|Kiwien;🥝
Avocado|Avocados;avocat|avocats;Avocado|Avocadoen;🥑
Granatapfel;grenade;Granatapel|Granatäppel
Feigen;figues;Fig|Figen
Datteln;dattes;Dattel|Dattelen
Rhabarber;rhubarbe;Rubbarb
Obst;fruits;Uebst|Fruucht;🍎
Gemüse;légumes;Geméis;🥕
Kartoffeln|Erdäpfel;pommes de terre|patates;Gromperen|Bupp|Buppen|Gromper;🥔
Süßkartoffeln;patates douces;;🍠
Zwiebeln|Zwiebel;oignons|oignon;Ënnen|Ënn|Zwiwwel|Zwiwwelen;🧅
Rote Zwiebeln;oignons rouges;rout Ënnen?;🧅
Frühlingszwiebeln;oignons nouveaux|cébettes;Fréijoersënn|Fréijoersënnen|Fréijoerszwiwwel|Fréijoerszwiwwelen
Schalotten;échalotes;Schallott|Schallotten
Knoblauch;ail;Knuewelek;🧄
Ingwer;gingembre;Ingwer|Geimer|Gingembre
Karotten|Möhren|Möhre;carottes|carotte;Muerten|Muert|Wuerzel|Wuerzelen;🥕
Tomaten|Tomate;tomates|tomate;Tomaten|Tomat;🍅
Cherrytomaten|Kirschtomaten;tomates cerises;Kiischtentomat|Kiischtentomaten|Tomate cerise|Tomate-cerisen;🍅
Gurke|Salatgurke|Gurken;concombre;Kornischong|Kornischongen|Concomber|Concomberen;🥒
Paprika;poivron|poivrons;Paprika|Paprikaen|Peperoni|Peperonien|Poivron|Poivronen;🫑
Zucchini;courgette|courgettes;Zucchini|Courgette|Courgetten|Zucchinien
Aubergine|Auberginen;aubergine|aubergines;Aubergine|Auberginnen;🍆
Brokkoli;brocoli;Brokkoli;🥦
Blumenkohl;chou-fleur;Choufleur|Choufleuren
Weißkohl|Kohl;chou blanc|chou;Kabes;🥬
Rotkohl;chou rouge;roude Kabes?
Wirsing;chou frisé|chou de Milan;Werjem;🥬
Rosenkohl;choux de Bruxelles;Brockelchen|Brockelcher
Grünkohl;chou kale|kale;;🥬
Spinat|Blattspinat;épinards;Spinat|Päinetsch;🥬
Salat|Kopfsalat;salade|laitue;Zalot|Zaloten|Heederzalot|Laitue;🥬
Feldsalat;mâche;Mauséiercherszalot;🥬
Rucola;roquette;Rucola;🥬
Eisbergsalat;iceberg|salade iceberg;Äisbierg|Äisbierger;🥬
Chicorée;chicons|endives;Chicon|Chiconen
Lauch|Porree;poireaux|poireau;Porrett|Porretten
Sellerie|Knollensellerie;céleri|céleri-rave;Zelleri|Kappzelleri|Kappzellerien
Staudensellerie;céleri branche;Staangenzelleri
Fenchel;fenouil;Fenchel
Rote Bete|Rote Beete;betterave rouge|betteraves;Rommel|Rommelen
Radieschen;radis;Réidchen|Réidercher
Rettich;radis noir|radis blanc;Réidech
Kürbis;potiron|courge|butternut;Kürbis|Kalbass|Kalbassen|Kürbissen;🎃
Mais|Maiskolben;maïs|épis de maïs;Mais|Tierkesche Weess;🌽
Champignons|Pilze;champignons;Champignonen|Pilz|Pilzen|Pilzer|Champignon;🍄
Grüne Bohnen|Bohnen;haricots verts|haricots;Bounen|Boun
Erbsen;petits pois;Ierbessen|Ierbes
Spargel;asperges;Spargel|Spargelen
Petersilie;persil;Péiterséileg;🌿
Schnittlauch;ciboulette;Bratzel|Bratzelen;🌿
Basilikum;basilic;Basilikum;🌿
Koriander;coriandre;Koriander;🌿
Minze;menthe;Mënz;🌿
Dill;aneth;Dill|Dëll|Kornischongskraut;🌿
Thymian;thym;Thymian|Teimerjännchen;🌿
Rosmarin;romarin;Rosmarin;🌿
Kräuter;herbes|fines herbes;Kraider|Kraut;🌿
Pastinaken;panais;Pastinak|Pastinaken|Péitener
Kohlrabi;chou-rave;Kolrabi|Knuppekoul|Knuppekéil|Kolraf|Kolrawen
Edamame;edamame;
Sprossen;pousses|germes de soja;Schoss|Sprass|Sprëss;🌱
Oliven;olives;Oliven|Oliv;🫒
`,
brot: `
Ciabatta;ciabatta;;🍞
Mischbrot;pain mélangé;;🍞
Roggenbrot;pain de seigle;Karbrout;🍞
Dinkelbrot;pain d'épeautre;;🍞
Laugenbrötchen;petits pains bretzel;;🥨
Rosinenbrötchen;pains aux raisins;
Krapfen|Berliner;beignets;Berliner;🍩
Donuts;donuts;Donut|Donutten|Donuts;🍩
Lebkuchen;pain d'épices;Liefkuch|Liefkuchen;🍪
Stollen;stollen;Galerie|Galerien|Stollen
Brot;pain;Brout|Schmier|Schmieren;🍞
Baguette;baguette;Baguette|Baguetten;🥖
Vollkornbrot;pain complet;Vollkarbrout;🍞
Toast|Toastbrot;pain de mie|toast;Toast|Toasten|Toastbrout;🍞
Brötchen;petits pains|pistolets;Bréitchen|Bréidercher|Mëtsch|Mëtschen
Croissants|Croissant;croissants|croissant;Croissanten|Croissant;🥐
Pain au chocolat|Schokobrötchen;pains au chocolat;;🥐
Brezeln|Brezel;bretzels;Bretzel|Bretzelen;🥨
Knäckebrot;pain suédois;Knäckebrout
Zwieback;biscottes;Zwiback|Zwibacken
Wraps|Tortillas;wraps|tortillas;;🌯
Pitabrot|Fladenbrot;pain pita;;🫓
Burgerbrötchen;pains burger|buns;;🍔
Hotdog-Brötchen;pains hot-dog;;🌭
Kuchen;gâteau;Kuch|Kuchen;🍰
Torte;tarte;Taart;🎂
Muffins;muffins;Muffin|Muffinnen|Muffins;🧁
Kekse|Plätzchen;biscuits;Kichelcher|Biscuit|Kichelchen;🍪
Waffeln;gaufres;Eisekuch|Eisekuchen|Cornet|Corneten;🧇
Brioche;brioche;Brioche|Briosch|Brioschen
Paniermehl|Semmelbrösel;chapelure;Panéiermiel
`,
milch: `
Kondensmilch;lait concentré;
Sahnejoghurt;yaourt à la crème;
Fruchtjoghurt;yaourt aux fruits;
Trinkjoghurt;yaourt à boire;
Schlagsahne (Spray)|Sprühsahne;chantilly en bombe;
Kräuterbutter;beurre aux herbes;;🧈
Gesalzene Butter;beurre salé;;🧈
Hüttenkäse;cottage cheese;Cottagecheese;🧀
Bergkäse;fromage de montagne;;🧀
Roquefort|Blauschimmelkäse;roquefort|bleu;Roquefort|Roqueforten;🧀
Scheibenkäse;fromage en tranches;;🧀
Milch|Vollmilch;lait|lait entier;Mëllech|Vollmëllech
Fettarme Milch;lait demi-écrémé;
H-Milch;lait UHT;
Hafermilch;lait d'avoine|boisson avoine;
Sojamilch;lait de soja|boisson soja;Sojamëllech
Mandelmilch;lait d'amande;
Laktosefreie Milch;lait sans lactose;
Butter;beurre;Botter;🧈
Margarine;margarine;Margarine|Margarinn;🧈
Sahne|Schlagsahne;crème|crème liquide|crème fraîche liquide;Ram|Schmant|Klappschmant|Schlagsan
Saure Sahne|Schmand;crème aigre;Sauerram
Crème fraîche;crème fraîche;Crème fraîche?
Joghurt|Jogurt;yaourt|yaourts|yogourt;Jugurt|Jugurten
Naturjoghurt;yaourt nature;
Griechischer Joghurt;yaourt grec;
Quark;fromage blanc;Stoffi
Skyr;skyr;
Pudding;pudding|crème dessert;Pudding|Puddingen;🍮
Käse;fromage;Kéis;🧀
Kochkäse;cancoillotte;Kachkéis;🧀
Gouda;gouda;;🧀
Emmentaler;emmental;Emmentaler;🧀
Reibekäse|Geriebener Käse;fromage râpé|gruyère râpé;geriwwe Kéis?;🧀
Parmesan;parmesan;Parmesan;🧀
Mozzarella;mozzarella;Mozzarella;🧀
Feta|Schafskäse;feta;Schofskéis|Schofskéisen|Schofskéiser;🧀
Camembert;camembert;Camembert|Camemberten;🧀
Brie;brie;;🧀
Frischkäse;fromage frais|fromage à tartiner;;🧀
Raclettekäse;fromage à raclette;Racletteskéis?;🧀
Ziegenkäse;fromage de chèvre;Geessekéis|Geessekéisen|Geessekéiser;🧀
Comté;comté;Grofschaft|Grofschaften|Grof|Grofen;🧀
Mascarpone;mascarpone;;🧀
Ricotta;ricotta;Ricotta;🧀
Halloumi;halloumi;;🧀
Eier|Ei;œufs|oeufs|œuf;Eeër|Ee|Wak|Jick|Jicken|Klut|Kluten;🥚
Buttermilch;babeurre|lait ribot;Bottermëllech
Kefir;kéfir;
Milchreis;riz au lait;;🍚
`,
fleisch: `
Schweinefilet;filet mignon de porc;
Rinderfilet;filet de bœuf;Rëndsfilet
Rouladen;paupiettes;Rullad|Rulladen
Braten|Schweinebraten;rôti|rôti de porc;Schwéngsbrot|Schwéngsbroten
Spareribs|Rippchen;travers de porc;;🍖
Hähnchenflügel|Chicken Wings;ailes de poulet;;🍗
Cordon bleu;cordon bleu;Cordon-bleu|Cordon-bleuen
Geflügelwurst;charcuterie de volaille;
Kochwurst;saucisse à cuire;
Fleischkäse|Leberkäse;pâté de viande|fromage de tête;
Fleisch;viande;Fleesch
Hackfleisch|Gehacktes;viande hachée|haché;Gehacktes
Rinderhack;haché de bœuf;
Rindfleisch;bœuf|viande de bœuf;Rëndfleesch
Steak|Steaks;steak|steaks|entrecôte;Bifdeck|Bifdecker
Schweinefleisch;porc|viande de porc;Schwéngefleesch
Schnitzel;escalopes|escalope;Schnitzel|Schnitzelen
Kotelett|Koteletts;côtelettes;Kotlett|Kotletten
Kalbfleisch;veau;Kalleffleesch
Lammfleisch|Lamm;agneau;Lämmchen|Lämmercher|Hämmelfleesch
Hähnchen|Huhn|Hühnchen;poulet;Poulet|Hong|Dickelchen|Dickelcher|Hénger;🍗
Hähnchenbrust|Hühnerbrust;blanc de poulet|filet de poulet;Héngerbroscht|Héngerbrëscht;🍗
Hähnchenschenkel;cuisses de poulet;;🍗
Pute|Putenbrust;dinde|blanc de dinde;Dinde|Mierhong|Mierhénger|Schnuddelhong;🍗
Gulasch;goulasch|ragoût;Gulasch|Gulaschen
Würstchen|Wiener;saucisses|knacks;Wierschtercher?|Wüürschtercher?;🌭
Grillwurst|Bratwurst;saucisses à griller;Grillwurscht|Grillwurschten;🌭
Mettwurst;saucisse fumée;Mettwurscht|Mettwurschten
Wurst|Aufschnitt;charcuterie;Wurscht|Charcuterie
Schinken|Kochschinken;jambon|jambon blanc;Ham|Hamen|gekachten Ham;🍖
Rohschinken;jambon cru|jambon sec;réi Ham
Salami;salami;Salami|Salamien
Speck;lardons|lard|bacon;Speck;🥓
Leberwurst;pâté de foie;Liewerwurscht|Liewerwurschten|Groen Drot
Pastete;pâté|terrine;Paschtéit|Terrinn|Terrinnen|Pâté|Pâtéen
Merguez;merguez;;🌭
Chorizo;chorizo;
Hackbällchen|Frikadellen;boulettes;Bullett|Bulletten
Burger|Hamburger;burgers|steaks hachés;Bierger|Hamburger;🍔
Ente;canard;Int|Inten|Waasserfläsch|Waasserfläschen;🍗
Kaninchen;lapin;Kanéngchen|Kanéngercher
Leberknödel;quenelles de foie;Kniddelen|Liewerkniddel|Liewerkniddelen
Blutwurst;boudin noir;Träipen|Träip
Weißwurst;boudin blanc;;🌭
`,
fisch: `
Dorade;dorade;Dorad|Doraden
Wolfsbarsch;bar|loup de mer;Loup de mer|Loup-de-meren
Scholle;plie;
Jakobsmuscheln;noix de Saint-Jacques;;🦪
Krabben;crabes;Krabb|Krabben;🦀
Fisch;poisson;Fësch
Lachs;saumon;Saumon|Saumonen
Räucherlachs;saumon fumé;
Thunfisch;thon;Thon|Thonen
Kabeljau;cabillaud;Cabillaud
Seelachs;colin|lieu noir;Seelachs
Forelle;truite;Forell|Frell|Frellen
Garnelen|Shrimps;crevettes;Crevetten|Crevette;🦐
Muscheln|Miesmuscheln;moules;Muschelen|Moulen|Muschel|Mull|Mullen;🦪
Fischstäbchen;bâtonnets de poisson|fish sticks;Fischstäbchen|Fischstäbercher|Fishstick|Fishsticken
Sardinen;sardines;Sardinnen|Sardinn
Hering;hareng;Héierenk|Héierenken|Héierenker|Piquet|Piqueten|Hierk|Hierken
Makrele;maquereau;Mackero|Mackeroen|Makréil|Makréilen
Surimi;surimi;
Tintenfisch;calamars|seiche;Tëntefësch;🦑
`,
kuehl: `
Rohkost|Gemüsesticks;crudités;;🥗
Feinkostsalat;salade traiteur;;🥗
Frühlingsrollen;nems|rouleaux de printemps;;🥟
Wraps (fertig)|Sandwich;sandwich;Sandwich|Sandwichen;🌯
Smoothie;smoothie;Smoothie|Smoothien;🥤
Veggie-Burger;burger végétarien;;🍔
Seitan;seitan;
Tempeh;tempeh;
Tofu;tofu;Tofu
Hummus;houmous;Humus
Pesto;pesto;Pesto|Pestoen
Frische Nudeln|Frischnudeln;pâtes fraîches;;🍝
Pizzateig;pâte à pizza;Pizzasdeeg;🍕
Blätterteig;pâte feuilletée;Bliederdeeg
Mürbeteig;pâte brisée|pâte sablée;Mierfdeeg
Flammkuchenteig;pâte à tarte flambée;
Gnocchi;gnocchis|gnocchi;Gnocchi|Gnocchien
Salat (fertig)|Fertigsalat;salade préparée;;🥗
Sushi;sushis;Sushi;🍣
Hefe|Frischhefe;levure fraîche;Hief
Fertiggericht;plat préparé;;🍱
Suppe;soupe|potage;Zopp|Zoppen;🍲
Kartoffelsalat;salade de pommes de terre;Gromperenzalot|Gromperenzaloten;🥗
Krautsalat;salade de chou|coleslaw;;🥗
Tzatziki;tzatziki;
Aufstrich;tartinade;
`,
tk: `
Tiefkühlfisch;poisson surgelé;;🐟
Tiefkühlhähnchen|Chicken Nuggets;nuggets de poulet;;🍗
Kräuterbaguette;baguette à l'ail|pain à l'ail;;🥖
Frühlingsrollen (TK);nems surgelés;;🥟
Eiscreme-Packung|Eis im Becher;pot de glace;;🍨
Tiefkühlbrötchen;petits pains à cuire;;🥖
Croissants (TK);croissants surgelés;;🥐
Pfannengericht;poêlée surgelée;
Tiefkühlpizza|Pizza;pizza surgelée|pizza;Pizza|Pizzaen;🍕
Pommes frites;frites|frites surgelées;Fritten;🍟
Eis|Speiseeis;glace|glaces;Glace|Äis|Glacen;🍦
Tiefkühlgemüse;légumes surgelés;;🥦
Tiefkühlspinat;épinards surgelés;;🥬
Tiefkühlerbsen;petits pois surgelés;;🥦
Tiefkühlbeeren;fruits rouges surgelés;;🫐
Kroketten;croquettes;Krockett|Krocketten
Rösti;rösti;Gromperekichelcher
Fischfilet (TK);filets de poisson surgelés;;🐟
Eiswürfel;glaçons;Äiswierfel|Äiswierfelen;🧊
Blätterteig (TK);pâte feuilletée surgelée;
Kräuter (TK);herbes surgelées;;🌿
`,
vorrat: `
Tagliatelle;tagliatelles;Tagliatelle|Tagliatellen;🍝
Fusilli;fusilli;;🍝
Spätzle;spätzle;
Reisnudeln;nouilles de riz;;🍜
Polenta;polenta;Polenta
Grieß;semoule;Schmull
Tomaten getrocknet;tomates séchées;;🍅
Antipasti;antipasti;;🫒
Rote Linsen;lentilles corail;;🫘
Erdnussöl;huile d'arachide;
Sesamöl;huile de sésame;
Worcestersauce;sauce Worcestershire;Worcestershirezooss
Tabasco;tabasco;
Sambal Oelek|Sriracha;sambal|sriracha;
Remoulade;rémoulade;
Grillsoße|Barbecuesauce;sauce barbecue;
Salatdressing|Dressing;vinaigrette;Dressing|Dressingen
Bratensoße;sauce pour rôti|fond de sauce;
Ravioli (Dose);raviolis en boîte;Ravioli|Raviolien;🍝
Sauerkraut;choucroute;Sauerkraut|Mous|Sauermous
Rotkohl (Glas);chou rouge en bocal;
Erbsen und Möhren;petits pois carottes;
Pfifferlinge (Glas);girolles en bocal;;🍄
Ananas (Dose);ananas en boîte;;🍍
Pfirsiche (Dose);pêches au sirop;;🍑
Trockenobst;fruits séchés;
Nudeln|Pasta;pâtes;Nuddelen|Zoossen|Nuddel|Pasta;🍝
Spaghetti;spaghetti|spaghettis;Spaghetti;🍝
Penne;penne;;🍝
Lasagneplatten|Lasagne;lasagnes|feuilles de lasagne;Lasagne|Lasagnen;🍝
Reis;riz;Räis;🍚
Basmatireis;riz basmati;;🍚
Risottoreis;riz à risotto|riz arborio;;🍚
Couscous;couscous;Couscous|Couscoussen
Bulgur;boulgour;
Quinoa;quinoa;
Linsen;lentilles;Lënsen|Lëns;🫘
Kichererbsen;pois chiches;Käicher|Kicherierbes|Kicherierbessen|Pois chiche|Pois-chichen;🫘
Kidneybohnen;haricots rouges;;🫘
Weiße Bohnen;haricots blancs;;🫘
Dosentomaten|Tomaten in Dosen|Gehackte Tomaten;tomates en conserve|tomates concassées;;🍅
Passierte Tomaten|Passata;coulis de tomates|passata;;🍅
Tomatenmark;concentré de tomates;Tomatekonzentrat|Tomatekonzentrater|Tomatepüree|Tomatepüreeën;🍅
Tomatensauce|Nudelsauce;sauce tomate;Tomatenzooss|Tomatenzoossen|Tomatenzosen;🍅
Mais (Dose);maïs en boîte;;🌽
Thunfisch (Dose);thon en boîte;;🐟
Konserven|Dosen;conserves;Konserven
Suppe (Tüte)|Tütensuppe;soupe en sachet;;🍲
Brühe|Gemüsebrühe;bouillon|bouillon de légumes;Bouillon|Britt|Britten|Bouillonen|Schmorri;🍲
Brühwürfel;cubes de bouillon|bouillon cube;Fëschküb|Fëschküben;🍲
Olivenöl;huile d'olive;Olivenueleg|Olivenueleger;🫒
Öl|Sonnenblumenöl|Speiseöl;huile|huile de tournesol;Ueleg|Ueleger
Rapsöl;huile de colza;Rapsueleg|Rapsueleger
Essig;vinaigre;Esseg|Esseger
Balsamico;vinaigre balsamique;Balsamicoesseg|Balsamicoesseger
Senf;moutarde;Moschter
Ketchup;ketchup;Ketchup;🍅
Mayonnaise|Mayo;mayonnaise|mayo;Mayonnaise
Sojasoße|Sojasauce;sauce soja;
Currypaste;pâte de curry;
Kokosmilch;lait de coco;;🥥
Gurken (Glas)|Gewürzgurken;cornichons;;🥒
Oliven (Glas);olives en bocal;;🫒
Kapern;câpres;
Pilze (Dose);champignons en boîte;;🍄
Apfelmus;compote|compote de pommes;Äppelmous|Äppelkompott|Äppelkompotten|Äppelkompotter;🍎
Instantnudeln;nouilles instantanées;;🍜
Kartoffelpüree (Pulver);purée en flocons;Gromperepüree|Gromperepüreeën;🥔
Haferflocken;flocons d'avoine;Huewerflakelen?;🥣
`,
backen: `
Hefeteig;pâte levée;Hiefdeeg
Kokosraspel;noix de coco râpée;;🥥
Marzipan;pâte d'amande;Marzipan
Pinienkerne;pignons de pin;
Sonnenblumenkerne;graines de tournesol;;🌻
Sesam;sésame;Seesam
Leinsamen;graines de lin;Fluesssom
Chiasamen;graines de chia;
Vanille|Vanilleschote;vanille|gousse de vanille;Vanill|Vanillsstaang|Vanillsstaangen
Vanillepudding (Pulver)|Puddingpulver;flan en poudre;
Tortenguss;nappage;Glasur|Glasuren
Natron;bicarbonate;
Agavendicksaft;sirop d'agave;
Muffinförmchen;caissettes à muffins;;🧁
Gemüsebrühe (Pulver);bouillon en poudre;
Knoblauchpulver;ail en poudre;;🧄
Ingwerpulver;gingembre en poudre;
Kurkuma;curcuma;Gielwuerzel|Kurkuma
Kräuter der Provence;herbes de Provence;;🌿
Pfefferkörner;poivre en grains;Pefferkär|Pefferkären
Mehl;farine;Miel;🌾
Weizenmehl;farine de blé;;🌾
Vollkornmehl;farine complète;Vollkarmiel;🌾
Zucker;sucre;Zocker
Puderzucker;sucre glace;Pudderzocker|Mielzocker
Brauner Zucker;sucre roux|cassonade;
Vanillezucker;sucre vanillé;Vanillzocker
Backpulver;levure chimique;Backpulver
Trockenhefe;levure sèche|levure boulangère;
Speisestärke;fécule|maïzena;
Kakao|Backkakao;cacao|cacao en poudre;Kakao
Schokotropfen;pépites de chocolat;;🍫
Kuvertüre|Backschokolade;chocolat pâtissier;;🍫
Mandeln;amandes;Mandelen|Mandel;🌰
Gemahlene Mandeln;poudre d'amandes|amandes en poudre;;🌰
Haselnüsse;noisettes;Hieselnëss|Hieselnoss;🌰
Walnüsse;noix;Hackernoss|Hackernëss|Schnatz|Schnätz;🌰
Nüsse;fruits secs|fruits à coque;Nëss|Noss;🌰
Rosinen;raisins secs;Roséng|Roséngen
Salz;sel;Salz;🧂
Pfeffer;poivre;Peffer
Paprikapulver;paprika;Paprika;🌶️
Curry|Currypulver;curry;Curry
Zimt;cannelle;Kanéil
Muskat|Muskatnuss;muscade|noix de muscade;Muskot|Muskotnoss|Muskotnëss
Oregano;origan;Léiffrabettstréi|Léiffrawësch|Oregano;🌿
Kreuzkümmel;cumin;Kräizkümmel
Chili|Chiliflocken;piment|chili;Chili|Piment|Chilien;🌶️
Lorbeer|Lorbeerblätter;laurier;Lorber|Lorberen;🌿
Gewürze;épices;Gewierzer|Gewierz
Kräutersalz;sel aux herbes;;🧂
Gelatine;gélatine;Gelatinn
Sahnesteif;fixe-chantilly;
Streusel|Zuckerstreusel;vermicelles|décorations;
Lebensmittelfarbe;colorant alimentaire;
Backpapier;papier cuisson;Bakpabeier
`,
fruehstueck: `
Porridge;porridge;;🥣
Granola|Knuspermüsli;granola|muesli croustillant;;🥣
Reiswaffeln;galettes de riz;
Espresso;espresso;Espresso
Kaffeefilter;filtres à café;
Milchschokolade;chocolat au lait;Mëllechschockela;🍫
Zartbitterschokolade;chocolat noir;;🍫
Lakritz;réglisse;Mokuch;🍬
Kekse (Schoko);biscuits au chocolat;;🍪
Kaffeesahne|Kondensmilch (Kaffee);crème à café;;🥛
Grüner Tee;thé vert;;🍵
Schwarztee;thé noir;;🍵
Müsli;muesli;Müsli|Müüsli|Müüslien;🥣
Cornflakes|Frühstücksflocken;céréales|corn flakes;Cornflakes;🥣
Marmelade|Konfitüre;confiture;Gebeess|Gebeesser;🫙
Honig;;Hunneg|Hunneger;🍯
Nutella|Schokocreme|Nussnougatcreme;pâte à tartiner|nutella;Schockelasbotter;🍫
Erdnussbutter;beurre de cacahuète;;🥜
Kaffee;café;Kaffi
Kaffeebohnen;café en grains;Kaffisboun|Kaffisbounen
Kaffeepads|Kaffeekapseln|Kapseln;capsules de café|dosettes;Kapselen|Kapsel
Löslicher Kaffee;café soluble;
Tee;thé;Téi;🍵
Kräutertee;tisane|infusion;Infusioun|Infusiounen|Kraidertéi;🍵
Kakaopulver|Kakao (Getränk);chocolat en poudre;
Schokolade;chocolat;Schockela|Schocki;🍫
Pralinen;pralines|chocolats;Knippchen|Knippercher;🍫
Gummibärchen;oursons|bonbons gélifiés;Gummibierercher?;🍬
Bonbons|Süßigkeiten;bonbons|friandises;Bonbonen|Genaschels|Geschneeks;🍬
Kaugummi;chewing-gum;Knätsch|Knätschen|Knätschgummi|Knätschgummien
Müsliriegel;barres de céréales;Müüslirigel|Müüslirigelen
Zuckersirup|Sirup;sirop;Sirop|Siropen
Ahornsirup;sirop d'érable;;🍁
`,
snacks: `
Erdnussflips|Flips;soufflés aux cacahuètes;;🥜
Brezeln (Snack);mini bretzels;;🥨
Oliven (Snack);olives apéritif;;🫒
Nüsse gesalzen;noix salées;;🥜
Pistazien;pistaches;Pistasch|Pistaschen;🥜
Cashews;noix de cajou;Cashewnoss|Cashewnëss;🥜
Chips;chips;Chips|Chipsen;🥔
Salzstangen;sticks salés;Salzstaang|Salzstaangen;🥨
Erdnüsse;cacahuètes;Afennoss|Afennëss|Kakuett|Kakuetten;🥜
Cracker;crackers;
Popcorn;pop-corn;Popcorn;🍿
Nachos|Tortilla-Chips;tortillas chips|nachos;
Studentenfutter;mélange de fruits secs;;🥜
Kekse (Snack);biscuits apéritif;;🍪
`,
getraenke: `
Tomatensaft;jus de tomate;;🧃
Traubensaft;jus de raisin;;🧃
Kokoswasser;eau de coco;;🥥
Malzbier;bière de malt;;🍺
Radler;panaché;Panaché;🍺
Cidre;cidre;Viz|Äppelviz
Portwein;porto;;🍷
Sherry;xérès;;🍷
Pastis;pastis;Pastis;🥃
Mirabellenschnaps|Schnaps;eau-de-vie|mirabelle;Drëpp|Mirabellendrëpp|Mirabellendrëppen|Drëppen;🥃
Sprudelwasser (Kasten);caisse d'eau;;💧
Leergut;vidanges|bouteilles consignées;Vidange;♻️
Wasser|Mineralwasser;eau|eau minérale;Waasser|Mineralwaasser;💧
Sprudelwasser;eau gazeuse|eau pétillante;Spruddelwaasser;💧
Stilles Wasser;eau plate;;💧
Saft;jus;Jus|Saaft;🧃
Orangensaft;jus d'orange;Orangëjus;🧃
Apfelsaft;jus de pomme;Äppeljus;🧃
Apfelschorle;jus de pomme pétillant;;🧃
Multivitaminsaft;jus multivitaminé;;🧃
Cola;coca|coca-cola|cola;Cola
Limonade|Limo;limonade|soda;Limonad
Eistee;thé glacé|ice tea;Icetea
Energy Drink;boisson énergisante;
Sirup (Getränk);sirop;
Bier;bière;Béier;🍺
Alkoholfreies Bier;bière sans alcool;;🍺
Wein;vin;Wäin|Wäiner;🍷
Rotwein;vin rouge;Roude Wäin;🍷
Weißwein;vin blanc;Wäisse Wäin;🍷
Rosé;rosé|vin rosé;Rosé|Rous|Rousen;🍷
Crémant|Sekt;crémant|mousseux;Cremant;🍾
Champagner;champagne;Schampes;🍾
Prosecco;prosecco;Prosecco?;🥂
Aperol;apérol;;🍹
Gin;gin;Gin;🍸
Whisky;whisky;Whisky;🥃
Rum;rhum;Rumm;🥃
Wodka;vodka;Vodka;🥃
Likör;liqueur;Likör;🥃
Tonic;tonic;
`,
drogerie: `
Lippenpflege|Labello;baume à lèvres|stick lèvres;;💄
Gesichtscreme;crème visage;
Haargel;gel cheveux;
Haarspray;laque;Hoerlack|Hoerlacker|Hoerlacken|Lack|Lacker|Lacken
Haarfarbe;coloration;Hoerfaarf|Hoerfaarwen
Nagelfeile;lime à ongles;;💅
Wärmflasche;bouillotte;Bettfläsch|Bettfläschen|Bull|Bullen
Vitamine;vitamines;Vitaminn|Vitaminnen;💊
Nasenspray;spray nasal;
Hustenbonbons;pastilles pour la gorge;
Desinfektionsmittel;désinfectant;Desinfectant|Desinfectanten|Desinfektiounsmëttel|Desinfektiounsmëttelen
Fieberthermometer;thermomètre;Thermometer|Thermometeren;🌡️
Toilettenpapier|Klopapier;papier toilette|papier WC;Toilettëpabeier|Cabinetspabeier|Schäisspabeier;🧻
Taschentücher;mouchoirs;Nuesschnappecher|Nuesschnappech|Schnappech|Schnappecher
Küchenrolle|Küchenpapier;essuie-tout|papier absorbant;Kichepabeier;🧻
Zahnpasta;dentifrice;Zännseef|Zännseefen|Zanpasta|Zanpastaen;🪥
Kinderzahnpasta;dentifrice pour enfants|dentifrice enfant;Kannerzännseef?|Kannerzanpasta?;🪥
Zahnbürste|Zahnbürsten;brosse à dents;Zännbiischt|Zännbiischten;🪥
Zahnseide;fil dentaire;
Mundspülung;bain de bouche;
Duschgel;gel douche;Duschgel|Duschgellen
Shampoo;shampooing|shampoing;Shampoing|Shampoingen
Spülung|Haarspülung;après-shampooing;Chasse|Chassen
Seife|Handseife;savon;Seef;🧼
Deo|Deodorant;déodorant|déo;Deo
Rasierer|Rasierklingen;rasoirs|lames de rasoir;Gillette|Gilletten;🪒
Rasierschaum;mousse à raser;;🪒
Handcreme|Bodylotion|Körpercreme;crème pour les mains|lait corporel;
Sonnencreme;crème solaire;Sonnecrème|Sonnecrèmen
Wattestäbchen;cotons-tiges;Ouerestäbchen|Ouerestäbercher
Wattepads;cotons démaquillants;
Binden;serviettes hygiéniques;
Tampons;tampons;Tampon|Tamponen
Pflaster;pansements;Plooschter|Plooschteren;🩹
Haargummis;élastiques à cheveux;
Kontaktlinsenmittel;produit lentilles;
Schmerztabletten|Paracetamol;paracétamol|antidouleur;Aspegic|Aspegicken|Aspirin|Aspirinnen|Aspro|Asproen;💊
Nagellackentferner;dissolvant;Dissolvant|Dissolvanten|Nagellackentferner;💅
Abschminktücher;lingettes démaquillantes;
Make-up;maquillage;Makeup|Maquillage;💄
`,
haushalt: `
Spülbürste;brosse vaisselle;Spullbiischt|Spullbiischten
Besen;balai;Biesem|Biesemen|Biischt|Biischten|Kierbiischt|Kierbiischten;🧹
Wischmopp|Mopp;serpillère|balai serpillère;Mopp|Moppen
Staubsaugerbeutel;sacs aspirateur;
Kalkreiniger;anti-calcaire;
Backofenreiner|Backofenspray;nettoyant four;
Ofenanzünder|Grillanzünder;allume-feu;;🔥
Wäscheklammern;pinces à linge;Klam|Klamen|Klamer|Klameren
Kleiderbügel;cintres;
Pfandflaschen;bouteilles consignées (vides);;♻️
Schuhcreme;cirage;Schongwichs|Schongwichsen|Wichs|Wichsen;👞
Geschenkpapier;papier cadeau;Kaddospabeier|Kaddospabeieren;🎁
Briefmarken;timbres;Käppchen|Käppercher|Timber|Timberen;✉️
Spülmittel;liquide vaisselle;Spullmëttel|Spullmëttelen
Spülmaschinentabs|Tabs;pastilles lave-vaisselle|tablettes lave-vaisselle;
Klarspüler;liquide de rinçage;
Spülmaschinensalz;sel lave-vaisselle;
Waschmittel;lessive;Wäschmëttel|Wäschpolver|Wäschmëttelen;🧺
Weichspüler;adoucissant;;🧺
Fleckentferner;détachant;Fleckewaasser;🧺
Allzweckreiniger;nettoyant multi-usage;
Glasreiniger;nettoyant vitres;
Badreiniger;nettoyant salle de bain;
WC-Reiniger;nettoyant WC|gel WC;
Entkalker;détartrant;
Bleiche;eau de javel;Javel?
Schwämme|Schwamm;éponges|éponge;Schwämm|Schwamp;🧽
Putzlappen|Lappen;chiffons|lavettes;Fatz|Fatzen|Lomp|Lompen;🧽
Mikrofasertücher;chiffons microfibre;;🧽
Müllbeutel|Mülltüten;sacs poubelle;Dreckstuten|Dreckstut;🗑️
Gelbe Säcke|Blaue Säcke|Valorlux;sacs Valorlux|sacs bleus;Valorlux-Säck?;🗑️
Alufolie;papier aluminium|papier alu;Sëlwerpabeier
Frischhaltefolie;film alimentaire;
Gefrierbeutel;sacs congélation;
Butterbrotpapier;papier sulfurisé;
Batterien;piles;Batterien|Batterie;🔋
Glühbirne|Leuchtmittel;ampoule;;💡
Kerzen;bougies;Käerzen|Käerz;🕯️
Streichhölzer;allumettes;Fixfeier;🔥
Servietten;serviettes|serviettes en papier;Zerwéit|Zerwéiten
Pappteller;assiettes en carton;
Grillkohle;charbon de bois;;🔥
Gefrierdosen|Dosen;boîtes de conservation;
Handschuhe (Putz);gants de ménage;Händsch|Händschen;🧤
Duftkerze|Raumduft;désodorisant;;🕯️
Insektenspray;insecticide;Insektegëft|Insektegëfter|Insektizid|Insektiziden;🦟
Klebeband;ruban adhésif|scotch;Pech|Pechpabeier|Scotch|Tape
`,
baby: `
Babyshampoo;shampooing bébé;
Fläschchen;biberon;Biberon|Biberonen|Fläsch|Fläschen
Badewasser-Zusatz;bain bébé;
Windeln;couches;Wëndelen
Feuchttücher;lingettes;Lingetten?
Babybrei|Gläschen;petits pots;Kippchen|Kippercher
Babymilch|Pre-Milch;lait infantile|lait bébé;
Schnuller;tétine;Suckel|Suckelen
Babycreme|Wundschutzcreme;crème change;
`,
tier: `
Katzenleckerli;friandises chat;;🐱
Hundeleckerli;friandises chien;;🐶
Kauknochen;os à mâcher;;🦴
Fischfutter;nourriture poissons;;🐠
Katzenfutter;nourriture pour chats|croquettes chat;Kazefudder?;🐱
Hundefutter;nourriture pour chiens|croquettes chien;Hondsfudder?;🐶
Katzenstreu;litière;;🐱
Leckerli|Tiersnacks;friandises pour animaux;Leckerli|Leckerlien
Vogelfutter;graines pour oiseaux;;🐦
`,
};
