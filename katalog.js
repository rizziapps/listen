// Grundkatalog: Alltagsartikel je Abteilung, Deutsch ; Französisch ; Luxemburgisch.
// „|“ trennt gleichwertige Wörter, das erste ist das übliche. Ein „?“ hinter einem luxemburgischen
// Wort heißt: Claude ist nicht sicher — bitte von der Familie prüfen (Liste: docs/KATALOG-LB.md).
// Von Claude zusammengestellt (nicht aus einer fremden App übernommen). Abteilungen: ABTEILUNGEN in index.html.
// Jede Zeile ein Produkt. Leere Sprache = Feld leer lassen.
window.KATALOG = {
obst: `
Kaki;kaki;
Litschi;litchis;
Passionsfrucht;fruit de la passion;
Papaya;papaye;
Kokosnuss;noix de coco;
Stachelbeeren;groseilles à maquereau;
Brombeeren;mûres;
Cranberries;cranberries|canneberges;
Topinambur;topinambour;
Artischocken;artichauts;
Okra;gombo;
Paksoi|Pak Choi;pak choï;
Romanasalat;romaine|laitue romaine;
Lollo Rosso;lollo rosso;
Babyspinat;pousses d'épinards;
Salbei;sauge;
Zitronengras;citronnelle;
Chilischoten|Peperoni;piments|piment frais;
Pilzmischung;mélange de champignons;
Austernpilze;pleurotes;
Shiitake;shiitaké;
Steinpilze;cèpes;
Äpfel|Apfel;pommes|pomme;Äppel|Apel
Birnen|Birne;poires|poire;Bieren
Bananen|Banane;bananes|banane;Bananen
Orangen|Apfelsinen|Orange;oranges|orange;Appelsinnen|Appelsinn
Mandarinen|Clementinen;mandarines|clémentines;Mandarinnen?
Zitronen|Zitrone;citrons|citron;Zitrounen|Zitroun
Limetten|Limette;citrons verts|limes;
Grapefruit;pamplemousse;
Trauben|Weintrauben;raisins;Drauwen
Erdbeeren;fraises;Äerdbieren|Äerdbier
Himbeeren;framboises;Himbieren?
Heidelbeeren|Blaubeeren;myrtilles;
Johannisbeeren;groseilles;
Kirschen;cerises;Kiischten
Pflaumen|Zwetschgen;prunes|quetsches;Quetschen
Mirabellen;mirabelles;Mirabellen
Aprikosen;abricots;Aprikosen
Pfirsiche|Pfirsich;pêches;Piischen?
Nektarinen;nectarines;
Melone|Honigmelone;melon;Melun?
Wassermelone;pastèque;
Ananas;ananas;Ananas
Mango;mangue;Mango
Kiwi;kiwis|kiwi;Kiwi
Avocado|Avocados;avocat|avocats;Avocat?
Granatapfel;grenade;
Feigen;figues;
Datteln;dattes;
Rhabarber;rhubarbe;Rhabarber
Obst;fruits;Uebst
Gemüse;légumes;Geméis
Kartoffeln|Erdäpfel;pommes de terre|patates;Gromperen
Süßkartoffeln;patates douces;
Zwiebeln|Zwiebel;oignons|oignon;Ënnen|Ënn
Rote Zwiebeln;oignons rouges;rout Ënnen
Frühlingszwiebeln;oignons nouveaux|cébettes;
Schalotten;échalotes;Schalotten
Knoblauch;ail;Knuewelek
Ingwer;gingembre;Ingwer
Karotten|Möhren|Möhre;carottes|carotte;Muerten|Muert
Tomaten|Tomate;tomates|tomate;Tomaten
Cherrytomaten|Kirschtomaten;tomates cerises;
Gurke|Salatgurke|Gurken;concombre;Kugomer|Gurk
Paprika;poivron|poivrons;Paprika
Zucchini;courgette|courgettes;Zucchini
Aubergine|Auberginen;aubergine|aubergines;Aubergine
Brokkoli;brocoli;Brokkoli
Blumenkohl;chou-fleur;Bloumekabes?
Weißkohl|Kohl;chou blanc|chou;Kabes|wäisse Kabes
Rotkohl;chou rouge;roude Kabes
Wirsing;chou frisé|chou de Milan;
Rosenkohl;choux de Bruxelles;Bréisseler Kabes?
Grünkohl;chou kale|kale;
Spinat|Blattspinat;épinards;Spinat
Salat|Kopfsalat;salade|laitue;Zalot
Feldsalat;mâche;Fiddelszalot?
Rucola;roquette;Rucola
Eisbergsalat;iceberg|salade iceberg;
Chicorée;chicons|endives;Chicon?
Lauch|Porree;poireaux|poireau;Poireau|Bréifer?
Sellerie|Knollensellerie;céleri|céleri-rave;Zelleri
Staudensellerie;céleri branche;
Fenchel;fenouil;Fenchel
Rote Bete|Rote Beete;betterave rouge|betteraves;rout Rommelen?
Radieschen;radis;Radiessercher?
Rettich;radis noir|radis blanc;
Kürbis;potiron|courge|butternut;Kürbis|Potiron
Mais|Maiskolben;maïs|épis de maïs;Mais
Champignons|Pilze;champignons;Champignonen
Grüne Bohnen|Bohnen;haricots verts|haricots;Bounen|gréng Bounen
Erbsen;petits pois;Ierbessen|Bëschbounen?
Spargel;asperges;Spargel
Petersilie;persil;Péiterséilech
Schnittlauch;ciboulette;Schnëttlek
Basilikum;basilic;Basilikum
Koriander;coriandre;
Minze;menthe;Mënz?
Dill;aneth;Dill
Thymian;thym;Thymian
Rosmarin;romarin;Rosmarin
Kräuter;herbes|fines herbes;Kraider
Pastinaken;panais;
Kohlrabi;chou-rave;Kolrabi?
Edamame;edamame;
Sprossen;pousses|germes de soja;
Oliven;olives;Oliven
`,
brot: `
Ciabatta;ciabatta;
Mischbrot;pain mélangé;
Roggenbrot;pain de seigle;
Dinkelbrot;pain d'épeautre;
Laugenbrötchen;petits pains bretzel;
Rosinenbrötchen;pains aux raisins;
Krapfen|Berliner;beignets;Kraapen?
Donuts;donuts;
Lebkuchen;pain d'épices;
Stollen;stollen;
Brot;pain;Brout
Baguette;baguette;Baguette
Vollkornbrot;pain complet;Vollkuerbrout?
Toast|Toastbrot;pain de mie|toast;Toast
Brötchen;petits pains|pistolets;Bréitchen|Bréidercher?
Croissants|Croissant;croissants|croissant;Croissanten
Pain au chocolat|Schokobrötchen;pains au chocolat;
Brezeln|Brezel;bretzels;Bretzel
Knäckebrot;pain suédois;
Zwieback;biscottes;
Wraps|Tortillas;wraps|tortillas;
Pitabrot|Fladenbrot;pain pita;
Burgerbrötchen;pains burger|buns;
Hotdog-Brötchen;pains hot-dog;
Kuchen;gâteau;Kuch
Torte;tarte;Taart
Muffins;muffins;
Kekse|Plätzchen;biscuits;Kichelcher|Kichercher?
Waffeln;gaufres;Wafelen?
Brioche;brioche;Brioche
Paniermehl|Semmelbrösel;chapelure;Panéiermiel?
`,
milch: `
Kondensmilch;lait concentré;
Sahnejoghurt;yaourt à la crème;
Fruchtjoghurt;yaourt aux fruits;
Trinkjoghurt;yaourt à boire;
Schlagsahne (Spray)|Sprühsahne;chantilly en bombe;
Kräuterbutter;beurre aux herbes;
Gesalzene Butter;beurre salé;
Hüttenkäse;cottage cheese;
Bergkäse;fromage de montagne;
Roquefort|Blauschimmelkäse;roquefort|bleu;
Scheibenkäse;fromage en tranches;
Milch|Vollmilch;lait|lait entier;Mëllech
Fettarme Milch;lait demi-écrémé;
H-Milch;lait UHT;
Hafermilch;lait d'avoine|boisson avoine;
Sojamilch;lait de soja|boisson soja;
Mandelmilch;lait d'amande;
Laktosefreie Milch;lait sans lactose;
Butter;beurre;Botter
Margarine;margarine;Margarine
Sahne|Schlagsahne;crème|crème liquide|crème fraîche liquide;Ram|Schlagram?
Saure Sahne|Schmand;crème aigre;
Crème fraîche;crème fraîche;Crème fraîche
Joghurt|Jogurt;yaourt|yaourts|yogourt;Yoghurt|Joghurt
Naturjoghurt;yaourt nature;
Griechischer Joghurt;yaourt grec;
Quark;fromage blanc;Quark
Skyr;skyr;
Pudding;pudding|crème dessert;
Käse;fromage;Kéis
Kochkäse;cancoillotte;Kachkéis
Gouda;gouda;
Emmentaler;emmental;
Reibekäse|Geriebener Käse;fromage râpé|gruyère râpé;geriwwe Kéis?
Parmesan;parmesan;
Mozzarella;mozzarella;
Feta|Schafskäse;feta;
Camembert;camembert;
Brie;brie;
Frischkäse;fromage frais|fromage à tartiner;
Raclettekäse;fromage à raclette;Racletteskéis?
Ziegenkäse;fromage de chèvre;
Comté;comté;
Mascarpone;mascarpone;
Ricotta;ricotta;
Halloumi;halloumi;
Eier|Ei;œufs|oeufs|œuf;Eeër|Ee|Äer
Buttermilch;babeurre|lait ribot;
Kefir;kéfir;
Milchreis;riz au lait;
`,
fleisch: `
Schweinefilet;filet mignon de porc;
Rinderfilet;filet de bœuf;
Rouladen;paupiettes;
Braten|Schweinebraten;rôti|rôti de porc;
Spareribs|Rippchen;travers de porc;
Hähnchenflügel|Chicken Wings;ailes de poulet;
Cordon bleu;cordon bleu;
Geflügelwurst;charcuterie de volaille;
Kochwurst;saucisse à cuire;
Fleischkäse|Leberkäse;pâté de viande|fromage de tête;
Fleisch;viande;Fleesch
Hackfleisch|Gehacktes;viande hachée|haché;Gehacks
Rinderhack;haché de bœuf;
Rindfleisch;bœuf|viande de bœuf;Rëndfleesch
Steak|Steaks;steak|steaks|entrecôte;Steak
Schweinefleisch;porc|viande de porc;Schwéngefleesch
Schnitzel;escalopes|escalope;Schnëtzel?
Kotelett|Koteletts;côtelettes;Kotlett?
Kalbfleisch;veau;Kallefleesch
Lammfleisch|Lamm;agneau;Lammfleesch?
Hähnchen|Huhn|Hühnchen;poulet;Poulet|Hong
Hähnchenbrust|Hühnerbrust;blanc de poulet|filet de poulet;
Hähnchenschenkel;cuisses de poulet;
Pute|Putenbrust;dinde|blanc de dinde;Dënn?
Gulasch;goulasch|ragoût;Gulasch
Würstchen|Wiener;saucisses|knacks;Wierschtercher|Wüürschtercher?
Grillwurst|Bratwurst;saucisses à griller;Grillwürscht?
Mettwurst;saucisse fumée;Mettwurscht
Wurst|Aufschnitt;charcuterie;Wuerscht
Schinken|Kochschinken;jambon|jambon blanc;Ham|gekachten Ham
Rohschinken;jambon cru|jambon sec;gereechten Ham?
Salami;salami;Salami
Speck;lardons|lard|bacon;Speck
Leberwurst;pâté de foie;
Pastete;pâté|terrine;Paschtéit
Merguez;merguez;
Chorizo;chorizo;
Hackbällchen|Frikadellen;boulettes;
Burger|Hamburger;burgers|steaks hachés;
Ente;canard;Int?
Kaninchen;lapin;Kanéngchen?
Leberknödel;quenelles de foie;Kniddelen|Lewwerkniddelen
Blutwurst;boudin noir;Träipen
Weißwurst;boudin blanc;
`,
fisch: `
Dorade;dorade;
Wolfsbarsch;bar|loup de mer;
Scholle;plie;
Jakobsmuscheln;noix de Saint-Jacques;
Krabben;crabes;
Fisch;poisson;Fësch
Lachs;saumon;Laachs?
Räucherlachs;saumon fumé;
Thunfisch;thon;Thon
Kabeljau;cabillaud;
Seelachs;colin|lieu noir;
Forelle;truite;Forell
Garnelen|Shrimps;crevettes;Crevetten
Muscheln|Miesmuscheln;moules;Muschelen|Moulen
Fischstäbchen;bâtonnets de poisson|fish sticks;
Sardinen;sardines;Sardinnen
Hering;hareng;Hiereng?
Makrele;maquereau;
Surimi;surimi;
Tintenfisch;calamars|seiche;
`,
kuehl: `
Rohkost|Gemüsesticks;crudités;
Feinkostsalat;salade traiteur;
Frühlingsrollen;nems|rouleaux de printemps;
Wraps (fertig)|Sandwich;sandwich;
Smoothie;smoothie;
Veggie-Burger;burger végétarien;
Seitan;seitan;
Tempeh;tempeh;
Tofu;tofu;Tofu
Hummus;houmous;
Pesto;pesto;Pesto
Frische Nudeln|Frischnudeln;pâtes fraîches;
Pizzateig;pâte à pizza;
Blätterteig;pâte feuilletée;
Mürbeteig;pâte brisée|pâte sablée;
Flammkuchenteig;pâte à tarte flambée;
Gnocchi;gnocchis|gnocchi;
Salat (fertig)|Fertigsalat;salade préparée;
Sushi;sushis;
Hefe|Frischhefe;levure fraîche;Hief
Fertiggericht;plat préparé;
Suppe;soupe|potage;Zopp
Kartoffelsalat;salade de pommes de terre;Gromperenzalot
Krautsalat;salade de chou|coleslaw;
Tzatziki;tzatziki;
Aufstrich;tartinade;
`,
tk: `
Tiefkühlfisch;poisson surgelé;
Tiefkühlhähnchen|Chicken Nuggets;nuggets de poulet;
Kräuterbaguette;baguette à l'ail|pain à l'ail;
Frühlingsrollen (TK);nems surgelés;
Eiscreme-Packung|Eis im Becher;pot de glace;
Tiefkühlbrötchen;petits pains à cuire;
Croissants (TK);croissants surgelés;
Pfannengericht;poêlée surgelée;
Tiefkühlpizza|Pizza;pizza surgelée|pizza;Pizza
Pommes frites;frites|frites surgelées;Fritten
Eis|Speiseeis;glace|glaces;Glace|Äis
Tiefkühlgemüse;légumes surgelés;
Tiefkühlspinat;épinards surgelés;
Tiefkühlerbsen;petits pois surgelés;
Tiefkühlbeeren;fruits rouges surgelés;
Kroketten;croquettes;Kroketten
Rösti;rösti;Gromperekichelcher?
Fischfilet (TK);filets de poisson surgelés;
Eiswürfel;glaçons;Äiswierfel?
Blätterteig (TK);pâte feuilletée surgelée;
Kräuter (TK);herbes surgelées;
`,
vorrat: `
Tagliatelle;tagliatelles;
Fusilli;fusilli;
Spätzle;spätzle;
Reisnudeln;nouilles de riz;
Polenta;polenta;
Grieß;semoule;
Tomaten getrocknet;tomates séchées;
Antipasti;antipasti;
Rote Linsen;lentilles corail;
Erdnussöl;huile d'arachide;
Sesamöl;huile de sésame;
Worcestersauce;sauce Worcestershire;
Tabasco;tabasco;
Sambal Oelek|Sriracha;sambal|sriracha;
Remoulade;rémoulade;
Grillsoße|Barbecuesauce;sauce barbecue;
Salatdressing|Dressing;vinaigrette;
Bratensoße;sauce pour rôti|fond de sauce;
Ravioli (Dose);raviolis en boîte;
Sauerkraut;choucroute;Sauerkraut|Schmuddi?
Rotkohl (Glas);chou rouge en bocal;
Erbsen und Möhren;petits pois carottes;
Pfifferlinge (Glas);girolles en bocal;
Ananas (Dose);ananas en boîte;
Pfirsiche (Dose);pêches au sirop;
Trockenobst;fruits séchés;
Nudeln|Pasta;pâtes;Nuddelen|Zoossen?
Spaghetti;spaghetti|spaghettis;Spaghetti
Penne;penne;
Lasagneplatten|Lasagne;lasagnes|feuilles de lasagne;Lasagne
Reis;riz;Räis
Basmatireis;riz basmati;
Risottoreis;riz à risotto|riz arborio;
Couscous;couscous;Couscous
Bulgur;boulgour;
Quinoa;quinoa;
Linsen;lentilles;Lënsen?
Kichererbsen;pois chiches;
Kidneybohnen;haricots rouges;
Weiße Bohnen;haricots blancs;
Dosentomaten|Tomaten in Dosen|Gehackte Tomaten;tomates en conserve|tomates concassées;
Passierte Tomaten|Passata;coulis de tomates|passata;
Tomatenmark;concentré de tomates;
Tomatensauce|Nudelsauce;sauce tomate;
Mais (Dose);maïs en boîte;
Thunfisch (Dose);thon en boîte;
Konserven|Dosen;conserves;Konserven
Suppe (Tüte)|Tütensuppe;soupe en sachet;
Brühe|Gemüsebrühe;bouillon|bouillon de légumes;Bouillon
Brühwürfel;cubes de bouillon|bouillon cube;
Olivenöl;huile d'olive;Olivenueleg
Öl|Sonnenblumenöl|Speiseöl;huile|huile de tournesol;Ueleg
Rapsöl;huile de colza;
Essig;vinaigre;Esseg
Balsamico;vinaigre balsamique;
Senf;moutarde;Moschter
Ketchup;ketchup;Ketchup
Mayonnaise|Mayo;mayonnaise|mayo;Mayonnaise
Sojasoße|Sojasauce;sauce soja;
Currypaste;pâte de curry;
Kokosmilch;lait de coco;
Gurken (Glas)|Gewürzgurken;cornichons;Gurkelcher|Cornichonen?
Oliven (Glas);olives en bocal;
Kapern;câpres;
Pilze (Dose);champignons en boîte;
Apfelmus;compote|compote de pommes;Äppelmous?
Instantnudeln;nouilles instantanées;
Kartoffelpüree (Pulver);purée en flocons;
Haferflocken;flocons d'avoine;Huewerflakelen?
`,
backen: `
Hefeteig;pâte levée;
Kokosraspel;noix de coco râpée;
Marzipan;pâte d'amande;
Pinienkerne;pignons de pin;
Sonnenblumenkerne;graines de tournesol;
Sesam;sésame;
Leinsamen;graines de lin;
Chiasamen;graines de chia;
Vanille|Vanilleschote;vanille|gousse de vanille;
Vanillepudding (Pulver)|Puddingpulver;flan en poudre;
Tortenguss;nappage;
Natron;bicarbonate;
Agavendicksaft;sirop d'agave;
Muffinförmchen;caissettes à muffins;
Gemüsebrühe (Pulver);bouillon en poudre;
Knoblauchpulver;ail en poudre;
Ingwerpulver;gingembre en poudre;
Kurkuma;curcuma;
Kräuter der Provence;herbes de Provence;
Pfefferkörner;poivre en grains;
Mehl;farine;Miel
Weizenmehl;farine de blé;
Vollkornmehl;farine complète;
Zucker;sucre;Zocker
Puderzucker;sucre glace;Pudderzocker?
Brauner Zucker;sucre roux|cassonade;
Vanillezucker;sucre vanillé;Vanillenzocker?
Backpulver;levure chimique;Backpolver?
Trockenhefe;levure sèche|levure boulangère;
Speisestärke;fécule|maïzena;
Kakao|Backkakao;cacao|cacao en poudre;Kakao
Schokotropfen;pépites de chocolat;
Kuvertüre|Backschokolade;chocolat pâtissier;
Mandeln;amandes;Mandelen
Gemahlene Mandeln;poudre d'amandes|amandes en poudre;
Haselnüsse;noisettes;Hieselnëss?
Walnüsse;noix;Okernëss?
Nüsse;fruits secs|fruits à coque;Nëss
Rosinen;raisins secs;Rousinnen?
Salz;sel;Salz
Pfeffer;poivre;Peffer
Paprikapulver;paprika;Paprika
Curry|Currypulver;curry;Curry
Zimt;cannelle;Kanéil
Muskat|Muskatnuss;muscade|noix de muscade;
Oregano;origan;
Kreuzkümmel;cumin;
Chili|Chiliflocken;piment|chili;
Lorbeer|Lorbeerblätter;laurier;
Gewürze;épices;Gewierzer?
Kräutersalz;sel aux herbes;
Gelatine;gélatine;
Sahnesteif;fixe-chantilly;
Streusel|Zuckerstreusel;vermicelles|décorations;
Lebensmittelfarbe;colorant alimentaire;
Backpapier;papier cuisson;Bakpabeier?
`,
fruehstueck: `
Porridge;porridge;
Granola|Knuspermüsli;granola|muesli croustillant;
Reiswaffeln;galettes de riz;
Espresso;espresso;
Kaffeefilter;filtres à café;
Milchschokolade;chocolat au lait;
Zartbitterschokolade;chocolat noir;
Lakritz;réglisse;
Kekse (Schoko);biscuits au chocolat;
Kaffeesahne|Kondensmilch (Kaffee);crème à café;
Grüner Tee;thé vert;
Schwarztee;thé noir;
Müsli;muesli;Müsli
Cornflakes|Frühstücksflocken;céréales|corn flakes;Cornflakes
Marmelade|Konfitüre;confiture;Confiture|Gebeess
Honig;miel;Hunneg
Nutella|Schokocreme|Nussnougatcreme;pâte à tartiner|nutella;Nutella
Erdnussbutter;beurre de cacahuète;
Kaffee;café;Kaffi
Kaffeebohnen;café en grains;
Kaffeepads|Kaffeekapseln|Kapseln;capsules de café|dosettes;Kapselen?
Löslicher Kaffee;café soluble;
Tee;thé;Téi
Kräutertee;tisane|infusion;
Kakaopulver|Kakao (Getränk);chocolat en poudre;
Schokolade;chocolat;Schockela
Pralinen;pralines|chocolats;Pralinen
Gummibärchen;oursons|bonbons gélifiés;Gummibierercher?
Bonbons|Süßigkeiten;bonbons|friandises;Bonbonen|Schleckereien?
Kaugummi;chewing-gum;Kauchgummi?
Müsliriegel;barres de céréales;
Zuckersirup|Sirup;sirop;Sirop
Ahornsirup;sirop d'érable;
`,
snacks: `
Erdnussflips|Flips;soufflés aux cacahuètes;
Brezeln (Snack);mini bretzels;
Oliven (Snack);olives apéritif;
Nüsse gesalzen;noix salées;
Pistazien;pistaches;
Cashews;noix de cajou;
Chips;chips;Chips
Salzstangen;sticks salés;
Erdnüsse;cacahuètes;
Cracker;crackers;
Popcorn;pop-corn;Popcorn
Nachos|Tortilla-Chips;tortillas chips|nachos;
Studentenfutter;mélange de fruits secs;
Kekse (Snack);biscuits apéritif;
`,
getraenke: `
Tomatensaft;jus de tomate;
Traubensaft;jus de raisin;
Kokoswasser;eau de coco;
Malzbier;bière de malt;
Radler;panaché;
Cidre;cidre;Cidre
Portwein;porto;
Sherry;xérès;
Pastis;pastis;
Mirabellenschnaps|Schnaps;eau-de-vie|mirabelle;Drëpp
Sprudelwasser (Kasten);caisse d'eau;
Leergut;vidanges|bouteilles consignées;Leergut
Wasser|Mineralwasser;eau|eau minérale;Waasser
Sprudelwasser;eau gazeuse|eau pétillante;Sprëtzwaasser?
Stilles Wasser;eau plate;
Saft;jus;Jus
Orangensaft;jus d'orange;Orangëjus?
Apfelsaft;jus de pomme;Äppeljus
Apfelschorle;jus de pomme pétillant;
Multivitaminsaft;jus multivitaminé;
Cola;coca|coca-cola|cola;Coca
Limonade|Limo;limonade|soda;Limonad
Eistee;thé glacé|ice tea;Ice Tea
Energy Drink;boisson énergisante;
Sirup (Getränk);sirop;
Bier;bière;Béier
Alkoholfreies Bier;bière sans alcool;
Wein;vin;Wäin
Rotwein;vin rouge;roude Wäin
Weißwein;vin blanc;wäisse Wäin
Rosé;rosé|vin rosé;Rosé
Crémant|Sekt;crémant|mousseux;Crémant
Champagner;champagne;Schampes
Prosecco;prosecco;Prosecco
Aperol;apérol;
Gin;gin;
Whisky;whisky;
Rum;rhum;
Wodka;vodka;
Likör;liqueur;
Tonic;tonic;
`,
drogerie: `
Lippenpflege|Labello;baume à lèvres|stick lèvres;
Gesichtscreme;crème visage;
Haargel;gel cheveux;
Haarspray;laque;
Haarfarbe;coloration;
Nagelfeile;lime à ongles;
Wärmflasche;bouillotte;
Vitamine;vitamines;
Nasenspray;spray nasal;
Hustenbonbons;pastilles pour la gorge;
Desinfektionsmittel;désinfectant;
Fieberthermometer;thermomètre;
Toilettenpapier|Klopapier;papier toilette|papier WC;Toilettëpabeier|Kabinettspabeier?
Taschentücher;mouchoirs;Nuesschnappecher?
Küchenrolle|Küchenpapier;essuie-tout|papier absorbant;Kichepabeier?
Zahnpasta;dentifrice;Zännpasta?
Zahnbürste|Zahnbürsten;brosse à dents;Zännbiischt
Zahnseide;fil dentaire;
Mundspülung;bain de bouche;
Duschgel;gel douche;Duschgel
Shampoo;shampooing|shampoing;Shampoing
Spülung|Haarspülung;après-shampooing;
Seife|Handseife;savon;Seef
Deo|Deodorant;déodorant|déo;Deo
Rasierer|Rasierklingen;rasoirs|lames de rasoir;
Rasierschaum;mousse à raser;
Handcreme|Bodylotion|Körpercreme;crème pour les mains|lait corporel;
Sonnencreme;crème solaire;
Wattestäbchen;cotons-tiges;
Wattepads;cotons démaquillants;
Binden;serviettes hygiéniques;
Tampons;tampons;
Pflaster;pansements;Plooschter?
Haargummis;élastiques à cheveux;
Kontaktlinsenmittel;produit lentilles;
Schmerztabletten|Paracetamol;paracétamol|antidouleur;
Nagellackentferner;dissolvant;
Abschminktücher;lingettes démaquillantes;
Make-up;maquillage;
`,
haushalt: `
Spülbürste;brosse vaisselle;
Besen;balai;
Wischmopp|Mopp;serpillère|balai serpillère;
Staubsaugerbeutel;sacs aspirateur;
Kalkreiniger;anti-calcaire;
Backofenreiner|Backofenspray;nettoyant four;
Ofenanzünder|Grillanzünder;allume-feu;
Wäscheklammern;pinces à linge;
Kleiderbügel;cintres;
Pfandflaschen;bouteilles consignées (vides);
Schuhcreme;cirage;
Geschenkpapier;papier cadeau;
Briefmarken;timbres;
Spülmittel;liquide vaisselle;Spullmëttel?
Spülmaschinentabs|Tabs;pastilles lave-vaisselle|tablettes lave-vaisselle;
Klarspüler;liquide de rinçage;
Spülmaschinensalz;sel lave-vaisselle;
Waschmittel;lessive;Wäschmëttel|Wäschpolver?
Weichspüler;adoucissant;
Fleckentferner;détachant;
Allzweckreiniger;nettoyant multi-usage;
Glasreiniger;nettoyant vitres;
Badreiniger;nettoyant salle de bain;
WC-Reiniger;nettoyant WC|gel WC;
Entkalker;détartrant;
Bleiche;eau de javel;Javel
Schwämme|Schwamm;éponges|éponge;Schwämm
Putzlappen|Lappen;chiffons|lavettes;
Mikrofasertücher;chiffons microfibre;
Müllbeutel|Mülltüten;sacs poubelle;Dreckstuten?
Gelbe Säcke|Blaue Säcke|Valorlux;sacs Valorlux|sacs bleus;Valorlux-Säck
Alufolie;papier aluminium|papier alu;Alufolie
Frischhaltefolie;film alimentaire;
Gefrierbeutel;sacs congélation;
Butterbrotpapier;papier sulfurisé;
Batterien;piles;Batterien
Glühbirne|Leuchtmittel;ampoule;Bir?
Kerzen;bougies;Käerzen
Streichhölzer;allumettes;Fixfeier?
Servietten;serviettes|serviettes en papier;Servietten
Pappteller;assiettes en carton;
Grillkohle;charbon de bois;
Gefrierdosen|Dosen;boîtes de conservation;
Handschuhe (Putz);gants de ménage;
Duftkerze|Raumduft;désodorisant;
Insektenspray;insecticide;
Klebeband;ruban adhésif|scotch;Tesa
`,
baby: `
Babyshampoo;shampooing bébé;
Fläschchen;biberon;
Badewasser-Zusatz;bain bébé;
Windeln;couches;Wëndelen?
Feuchttücher;lingettes;Lingetten?
Babybrei|Gläschen;petits pots;
Babymilch|Pre-Milch;lait infantile|lait bébé;
Schnuller;tétine;Nuddel?
Babycreme|Wundschutzcreme;crème change;
`,
tier: `
Katzenleckerli;friandises chat;
Hundeleckerli;friandises chien;
Kauknochen;os à mâcher;
Fischfutter;nourriture poissons;
Katzenfutter;nourriture pour chats|croquettes chat;Kazefudder?
Hundefutter;nourriture pour chiens|croquettes chien;Hondsfudder?
Katzenstreu;litière;
Leckerli|Tiersnacks;friandises pour animaux;
Vogelfutter;graines pour oiseaux;
`,
};
