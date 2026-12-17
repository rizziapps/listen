// Grundkatalog: Alltagsartikel je Abteilung, Deutsch ; Französisch ; Luxemburgisch ; Emoji (optional, sonst das der Abteilung, ABT_ICO).
// „|“ trennt gleichwertige Wörter, das erste ist das übliche. Luxemburgisch nach dem LOD (lod.lu, Zenter fir
// d'Lëtzebuerger Sprooch), abgeglichen am 16.12.2026 mit Mehrzahl. Ein „?“ = nicht im LOD gefunden, von Claude —
// bitte von der Familie prüfen (Liste: docs/KATALOG-LB.md).
// Von Claude zusammengestellt; am 16.12.2026 um 448 Artikel aus dem Katalog von akaf.lu ergänzt (mit Erlaubnis
// des Betreibers, über den Nutzer). Deren luxemburgische Wörter tragen „?“, wenn sie nicht im LOD stehen. Abteilungen: ABTEILUNGEN in index.html.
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
Cranberries;cranberries|canneberges;Cranberryen?
Topinambur;topinambour;Topinambur|Topinamburen
Artischocken;artichauts;Artichaut|Artichauten
Okra;gombo;
Paksoi|Pak Choi;pak choï;;🥬
Romanasalat;romaine|laitue romaine;Réimerin|Réimerinnen;🥬
Lollo Rosso;lollo rosso;;🥬
Babyspinat;pousses d'épinards;Jonke Spinat?;🥬
Salbei;sauge;Salbei|Sauge;🌿
Zitronengras;citronnelle;Zitrounegras;🌿
Chilischoten;piments|piment frais;Chilli?;🌶️
Pilzmischung;mélange de champignons;;🍄
Austernpilze;pleurotes;Austereschwämm?;🍄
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
Himbeeren;framboises;Hammbier|Hammbieren
Heidelbeeren|Blaubeeren;myrtilles;Molbier;🫐
Johannisbeeren;groseilles;Krënschelen?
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
Süßkartoffeln;patates douces;Séiss Gromperen?;🍠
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
Rotkohl;chou rouge;roude Kabes?|Rouden Kabes?
Wirsing;chou frisé|chou de Milan;Werjem;🥬
Rosenkohl;choux de Bruxelles;Brockelchen|Brockelcher
Grünkohl;chou kale|kale;Grénge Kabes;🥬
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
Schwarze Johannisbeeren;cassis;Schwaarz Krënschelen?;🍇
Chinakohl;chou chinois;Chinakabes?;🥬
Weiße Rüben;navets;Wäiss Rommelen?;🍠
Schwarzwurzeln;salsifis;Schwaarzwuerzel;🍠
Meerrettich;raifort;Mierréideg?;🍠
Endivien;endive frisée;;🥬
Mangold;blettes;;🥬
Zuckerschoten;pois mange-tout;Zockerierbessen;
Dicke Bohnen;fèves;Déck Bounen?;
Estragon;;;🌿
Kerbel;cerfeuil;Kierwel;🌿
Suppengemüse;légumes pour potage;Geméiszopp;🥕
Frühkartoffeln;pommes de terre nouvelles;Fréi Gromperen?;🥔
Ofenkartoffeln;pommes de terre à four;Gromperen fir an den Uewen?;🥔
Grüner Spargel;asperges vertes;Gréng Spargelen?;🥦
Hokkaido-Kürbis;potimarron;Hokkaido?;🎃
Salatmischung;mélange de salades;Zalotsmëschung?;🥗
Radicchio;trévise;;🥬
Brunnenkresse;cresson de fontaine;Cresson;🌿
Kresse;cresson alénois;Kress?;🌱
Fleischtomaten;tomates cœur de bœuf;Fleeschtomaten?;🍅
Strauchtomaten;tomates en grappe;;🍅
Pfifferlinge;girolles;Pfifferlingen?;🍄
Braune Champignons;champignons bruns;Brong Champignonen?;🍄
Romanesco;chou romanesco;;🥦
Kochbananen;bananes plantain;Kachbananen?;🍌
Maniok;manioc;;🥔
Blutorangen;oranges sanguines;Blutappelsinnen?;🍊
Saftorangen;oranges à jus;Jusappelsinnen?;🍊
Quitten;coings;;🍐
Physalis;;;🍒
Drachenfrucht;fruit du dragon;Pitahaya?;🐉
Liebstöckel;livèche;Maggikraut?;🌿
Frischer Oregano;origan frais;Frësch Oregano?;🌿
Kräutertopf;pot d'herbes aromatiques;Kraiderdëppen?;🪴
Rote Trauben;raisins rouges;Rout Drauwen?;🍇
Weiße Trauben;raisins blancs;Wäiss Drauwen?;🍇
Rote Paprika;poivrons rouges;Rout Paprika?;🫑
Grüne Paprika;poivrons verts;Gréng Paprika?;🫑
Snackgurken;mini-concombres;Mini-Gurken?;🥒
Geschnittenes Obst;fruits découpés;Geschnidden Uebst?;🍉
Pomelo;;;🍊
Kumquats;;Kumquaten?;🍊
Zitronenmelisse;mélisse;Zitrounemëllis?;🌿
`,
brot: `
Ciabatta;ciabatta;;🍞
Mischbrot;pain mélangé;;🍞
Roggenbrot;pain de seigle;Karbrout;🍞
Dinkelbrot;pain d'épeautre;Dinkelbrout?;🍞
Laugenbrötchen;petits pains bretzel;Bretzelbréidercher?;🥨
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
Pain au chocolat|Schokobrötchen;pains au chocolat;Schockelaskichelcher?;🥐
Brezeln|Brezel;bretzels;Bretzel|Bretzelen;🥨
Knäckebrot;pain suédois;Knäckebrout
Zwieback;biscottes;Zwiback|Zwibacken
Wraps|Tortillas;wraps|tortillas;Tortillaen?;🌯
Pitabrot|Fladenbrot;pain pita;Pitabrout?;🫓
Burgerbrötchen;pains burger|buns;Burgerbréidercher?;🍔
Hotdog-Brötchen|Hot-Dog-Brötchen;pains hot-dog|pains à hot-dog;Hot-Dog-Bréidercher?;🌭
Kuchen;gâteau;Kuch|Kuchen;🍰
Torte;tarte;Taart;🎂
Muffins;muffins;Muffin|Muffinnen|Muffins;🧁
Kekse|Plätzchen;biscuits;Kichelcher|Biscuit|Kichelchen;🍪
Waffeln;gaufres;Eisekuch|Eisekuchen|Cornet|Corneten;🧇
Brioche;brioche;Brioche|Briosch|Brioschen
Paniermehl|Semmelbrösel;chapelure;Panéiermiel
Sauerteigbrot;pain au levain;Sauerdeegbrout?;🍞
Mehrkornbrot;pain multicéréales;Méikärebrout?;🍞
Glutenfreies Brot;pain sans gluten;Glutenfräi Brout?;🍞
Naan-Brot;pain naan;Naan?;🫓
Aufbackbaguettes;baguettes précuites;Virgebake Baguetten?;🥖
Aufbackbrötchen;petits pains précuits;Bréidercher fir opzebaken?;🥖
Grissini;gressins;;🥖
Madeleines;;Madeleinen;🧁
Rührkuchen;quatre-quarts;;🍰
Weihnachtsbaumstamm;bûche de Noël;Bûche;🍰
Dreikönigskuchen;galette des rois;Dräikinnekskuch;👑
Croutons;;Croutonen?;🍞
Körnerbrötchen;petits pains aux graines;Kärebréidercher?;🥯
Bagels;;Bagelen;🥯
Pastéis de Nata;;;🥧
Apfeltaschen;chaussons aux pommes;Äppelchausson?;🥧
Quiche;;;🥧
`,
milch: `
Kondensmilch;lait concentré;Kondensmëllech?
Sahnejoghurt;yaourt à la crème;
Fruchtjoghurt;yaourt aux fruits;Fruuchtjughurt?
Trinkjoghurt;yaourt à boire;Drénkyoghurt?
Schlagsahne (Spray)|Sprühsahne;chantilly en bombe;Schlagrumm an der Spray?
Kräuterbutter;beurre aux herbes;Kräiderbotter?;🧈
Gesalzene Butter;beurre salé;Gesalzene Botter?;🧈
Hüttenkäse;cottage cheese;Cottagecheese;🧀
Bergkäse;fromage de montagne;;🧀
Roquefort|Blauschimmelkäse;roquefort|bleu;Roquefort|Roqueforten;🧀
Scheibenkäse;fromage en tranches;;🧀
Milch|Vollmilch;lait|lait entier;Mëllech|Vollmëllech
Fettarme Milch;lait demi-écrémé;Hallef-entrahméiert Mëllech?
H-Milch;lait UHT;
Hafermilch;lait d'avoine|boisson avoine;Hawermëllech?
Sojamilch;lait de soja|boisson soja;Sojamëllech
Mandelmilch;lait d'amande;Mandelmëllech?
Laktosefreie Milch;lait sans lactose;Laktosefräi Mëllech?
Butter;beurre;Botter;🧈
Margarine;margarine;Margarine|Margarinn;🧈
Sahne|Schlagsahne;crème|crème liquide|crème fraîche liquide;Ram|Schmant|Klappschmant|Schlagsan
Saure Sahne|Schmand;crème aigre;Sauerram
Crème fraîche;crème fraîche;Crème fraîche?
Joghurt|Jogurt;yaourt|yaourts|yogourt;Jugurt|Jugurten
Naturjoghurt;yaourt nature;Natur-Yoghurt?
Griechischer Joghurt;yaourt grec;Griicheschen Jughurt?
Quark;fromage blanc;Stoffi
Skyr;skyr;
Pudding;pudding|crème dessert;Pudding|Puddingen;🍮
Käse;fromage;Kéis;🧀
Kochkäse;cancoillotte;Kachkéis;🧀
Gouda;gouda;;🧀
Emmentaler;emmental;Emmentaler;🧀
Reibekäse|Geriebener Käse;fromage râpé|gruyère râpé;geriwwe Kéis?|Geriwwene Kéis?;🧀
Parmesan;parmesan;Parmesan;🧀
Mozzarella;mozzarella;Mozzarella;🧀
Feta|Schafskäse;feta;Schofskéis|Schofskéisen|Schofskéiser;🧀
Camembert;camembert;Camembert|Camemberten;🧀
Brie;brie;;🧀
Frischkäse;fromage frais|fromage à tartiner;Frëschkéis?;🧀
Raclettekäse;fromage à raclette;Racletteskéis?|Raclettekéis?;🧀
Ziegenkäse;fromage de chèvre;Geessekéis|Geessekéisen|Geessekéiser;🧀
Comté;comté;Grofschaft|Grofschaften|Grof|Grofen;🧀
Mascarpone;mascarpone;;🧀
Ricotta;ricotta;Ricotta;🧀
Halloumi;halloumi;;🧀
Eier|Ei;œufs|oeufs|œuf;Eeër|Ee|Wak|Jick|Jicken|Klut|Kluten;🥚
Buttermilch;babeurre|lait ribot;Bottermëllech
Kefir;kéfir;
Milchreis;riz au lait;Räispudding?;🍚
Magermilch;lait écrémé;Mager Mëllech?;🥛
Kochsahne;crème à cuisiner;Kachrahm?;🥛
Schokomousse;mousse au chocolat;;🍫
Tiramisu;;;🍰
Tortellini;;;🥟
Freilandeier;œufs de plein air;Fräilaf-Eeër?;🥚
Bio-Eier;œufs bio;Bio-Eeër?;🥚
Wachteleier;œufs de caille;Wuechtelseeër?;🥚
Sojajoghurt;yaourt au soja;Soja-Yoghurt?;🌱
Grießpudding;gâteau de semoule;Grisspudding?;🍮
Crème brûlée;;;🍮
Panna cotta;;;🍮
Kakaomilch;lait chocolaté;Schockelamëllech?;🥛
Kokosdrink;boisson coco;Kokosmëllech zum Drénken?;🥥
Reisdrink;boisson au riz;Räisdrénk?;🌾
Pflanzenbutter;beurre végétal;Vegan Botter?;🧈
Schmalz;saindoux;;🧈
Frische Lasagneplatten;feuilles de lasagne fraîches;Frësch Lasagneblieder?;🍝
Filoteig;pâte filo;Filodeeg?;🥧
Croissant-Teig;pâte à croissants;Croissantsdeeg?;🥐
Guacamole;;;🥑
Taramas;tarama;;🐟
Frische Suppe;soupe fraîche;Frësch Zopp?;🍲
Falafel;falafels;;🧆
Veganes Hack;haché végétal;Vegan Hackfleesch?;🌱
Frischer Saft;jus frais;Frësche Jus?;🧃
Eiersalat;salade aux œufs;Eeërzalot?;🥚
Greyerzer;gruyère;;🧀
Gorgonzola;;;🧀
Käsefondue;fondue au fromage;Fonduekéis?;🧀
Cheddar;;;🧀
Burrata;;;🧀
Mimolette;;;🧀
Münsterkäse;munster;;🧀
Reblochon;;;🧀
Pecorino;;;🧀
Burgerkäse;fromage pour burger;Burgerkéis?;🧀
Geriebener Parmesan;parmesan râpé;Gerappte Parmesan?;🧀
Geriebener Mozzarella;mozzarella râpée;Gerappte Mozzarella?;🧀
Mini-Mozzarella;billes de mozzarella;Mozzarellakugelen?;🧀
Manchego;;;🧀
Edamer;édam;Edammer?;🧀
Maasdamer;maasdam;;🧀
Leerdammer;;;🧀
Appenzeller;;;🧀
Tilsiter;tilsit;;🧀
Raclettekäse in Scheiben;raclette en tranches;Raclettekéis a Scheiwen?;🧀
Morbier;;;🧀
Saint-Nectaire;;;🧀
Tomme;;;🧀
Chaource;;;🧀
Herver Käse;herve;;🧀
Boursin;;;🧀
Ziegenfrischkäse;chèvre frais;Frëschen Geessekéis?;🐐
Ziegenkäserolle;bûche de chèvre;Geessekéisroll?;🐐
Portugiesischer Frischkäse;fromage frais portugais;Queijo fresco?;🧀
Serra da Estrela;;;🧀
Veganer Käse;fromage végétal;Vegane Kéis?;🌱
Räucherkäse;fromage fumé;Gefëmmte Kéis?;🧀
Käseplatte;plateau de fromages;Kéisplateau?;🧀
Babybel;;;🧀
`,
fleisch: `
Schweinefilet;filet mignon de porc;Schwéngsfilet
Rinderfilet;filet de bœuf;Rëndsfilet
Rouladen;paupiettes;Rullad|Rulladen
Braten|Schweinebraten;rôti|rôti de porc;Schwéngsbrot|Schwéngsbroten
Spareribs|Rippchen;travers de porc;Rippercher?;🍖
Hähnchenflügel|Chicken Wings;ailes de poulet;Poulesflügelen?;🍗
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
Hähnchenschenkel;cuisses de poulet;Pouleskeilen?;🍗
Pute|Putenbrust;dinde|blanc de dinde;Dinde|Mierhong|Mierhénger|Schnuddelhong;🍗
Gulasch;goulasch|ragoût;Gulasch|Gulaschen
Würstchen|Wiener;saucisses|knacks;Wierschtercher?|Wüürschtercher?|Wirschtercher?;🌭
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
Weißwurst;boudin blanc;Wäisswurscht?;🌭
Grillfleisch;grillades;Gräibrot?;🥩
Kassler;collet fumé;Judd;🥩
Roastbeef;rosbif;;🥩
Suppenfleisch;pot-au-feu;Zoppefleesch?;🥩
Haxe;jarret;Haxen?;🥩
Thüringer;saucisses grillées;;🌭
Hähnchenschenkel ohne Knochen;hauts de cuisse de poulet;Pouletsbeen ouni Schank?;🍗
Ganzes Hähnchen;poulet entier;Ganze Poulet?;🐔
Hähnchenstreifen;aiguillettes de poulet;Pouletsstreifen?;🍗
Putenaufschnitt;dinde en tranches;Kalkounescheiwen?;🦃
Entenbrust;magret de canard;Entebroscht?;🦆
Schweinebauch;poitrine de porc;Schwéngsbauch?;🐖
Schweinekoteletts;côtes de porc;Schwéngskotletten?;🐖
Schweineschnitzel;escalopes de porc;Schwéngsescalopen?;🐖
Kalbsschnitzel;escalopes de veau;Kallefsescalopen?;🐄
Rinderbraten;rôti de bœuf;Rëndsbrot;🐄
Rumpsteak;faux-filet;;🥩
Rindercarpaccio;carpaccio de bœuf;Carpaccio?;🥩
Tatar;tartare;Tartar?;🥩
Gemischtes Hackfleisch;haché porc-bœuf;Gemëschte Hackfleesch?;🥩
Lammkoteletts;côtelettes d'agneau;Lammkotletten?;🐑
Lammkeule;gigot d'agneau;Gigot;🐑
Dönerfleisch;viande à kebab;Kebabfleesch?;🥙
Grillspieße;brochettes;Brochetten;🍢
Gyros;;;🥙
Fondue-Fleisch;viande à fondue;Fondue-Fleesch?;🥩
Raclette-Aufschnitt;charcuterie à raclette;Charcuterie fir Raclette?;🥓
Wiener Würstchen;saucisses de Francfort;Wiener Wirschtercher?;🌭
Chipolatas;;Chipolataen?;🌭
Parmaschinken;jambon de Parme;Parmaham?;🍖
Serranoschinken;jambon serrano;Serranoham?;🍖
Mortadella;mortadelle;;🍖
Paio;;;🌭
Farinheira;;;🌭
Hühnerleber;foies de volaille;Pouletslebber?;🐔
Kalbsleber;foie de veau;Kallefslebber?;🐄
Gänsestopfleber;foie gras;;🦆
Hirschfleisch;viande de cerf;Hierschfleesch?;🦌
Wildschwein;sanglier;Wëllschwäin;🐗
Wachteln;cailles;Wuechtelen;🐦
Perlhuhn;pintade;Perlhong?;🐦
`,
fisch: `
Dorade;dorade;Dorad|Doraden
Wolfsbarsch;bar|loup de mer;Loup de mer|Loup-de-meren
Scholle;plie;Scholl
Jakobsmuscheln;noix de Saint-Jacques;Jakobsmullen?;🦪
Krabben;crabes;Krabb|Krabben;🦀
Fisch;poisson;Fësch
Lachs;saumon;Saumon|Saumonen
Räucherlachs;saumon fumé;Gefëmmte Saumon?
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
Seezunge;sole;Seezong?;🐟
Scampi;scampis;;🦐
Lachsfilet;pavé de saumon;Saumonsfilet?;🐟
Kabeljaufilet;dos de cabillaud;Kabeljausfilet?;🐟
Stockfisch;morue salée;Bacalhau;🐟
Seehecht;merlu;Seehiecht?;🐟
Seeteufel;lotte;;🐟
Tilapia;;;🐟
Pangasius;panga;;🐟
Rotbarsch;sébaste;Rouden Bärsch?;🐟
Schwertfisch;espadon;Schwäertfësch;🐟
Frischer Thunfisch;thon frais;Frësche Thon?;🐟
Geräucherte Forelle;truite fumée;Gefëmmten Forell?;🐟
Geräucherte Makrele;maquereau fumé;Gefëmmte Makréil?;🐟
Rollmops;harengs marinés;;🐟
Panierter Fisch;filets de poisson panés;Panéierte Fëschfilet?;🐟
Austern;huîtres;Austeren;🦪
Venusmuscheln;palourdes;Vongole?;🐚
Oktopus;poulpe;Krak?;🐙
Hummer;homard;;🦞
Kaisergranat;langoustines;Langoustinen?;🦐
Riesengarnelen;gambas;Gambaen?;🦐
Gekochte Garnelen;crevettes cuites;Kachen Crevetten?;🦐
Kaviar;caviar;;🥄
Deutscher Kaviar;œufs de lump;Fëschrou?;🥄
Sardellen;anchois;Anchoisen;🐟
Fischsuppe;soupe de poisson;Fëschzopp;🍲
Meeresfrüchte-Mix;cocktail de fruits de mer;Mieresfrüchtemëschung?;🦐
`,
kuehl: `
Rohkost|Gemüsesticks;crudités;;🥗
Feinkostsalat;salade traiteur;;🥗
Frühlingsrollen;nems|rouleaux de printemps;Fréijoersrollen?;🥟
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
Salat (fertig)|Fertigsalat;salade préparée;Fäerdegen Zalot?;🥗
Sushi;sushis;Sushi;🍣
Hefe|Frischhefe;levure fraîche;Hief
Fertiggericht;plat préparé;Fäerdegt Iessen?;🍱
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
Wok-Gemüse;poêlée de légumes;Wok-Geméis?;🥢
TK-Garnelen;crevettes surgelées;Déifkillt Crevetten?;🦐
TK-Hähnchen;poulet surgelé;Déifkillte Poulet?;🍗
Kartoffelecken;potatoes;Gromperenecken?;🥔
TK-Croissants;viennoiseries surgelées;Déifkillt Croissanten?;🥐
TK-Baguettes;baguettes surgelées;Déifkillt Baguetten?;🥖
TK-Lasagne;lasagnes surgelées;Déifkillt Lasagne?;🍝
TK-Gerichte;plats surgelés;Déifkillt Plat?;🍱
TK-Suppe;soupe surgelée;Déifkillt Zopp?;🍲
Dumplings;raviolis chinois;;🥟
TK-Snacks;amuse-bouches surgelés;Déifkillt Snacks?;🍢
TK-Burger;burgers surgelés;Déifkillt Burger?;🍔
Eis am Stiel;glaces à l'eau;Glacestilen?;🍦
Eistüten;cornets glacés;Glacecornetten?;🍦
Sorbet;;;🍧
Eistorte;gâteau glacé;Déifkillten Taart?;🍰
Pizzabaguettes;baguettes pizza;Pizzabaguetten?;🍕
TK-Avocado;avocat surgelé;Déifkillt Avocado?;🥑
Smoothie-Mix;mélange pour smoothie;Smoothie-Mëschung?;🍓
`,
vorrat: `
Tagliatelle;tagliatelles;Tagliatelle|Tagliatellen;🍝
Fusilli;fusilli;;🍝
Spätzle;spätzle;
Reisnudeln;nouilles de riz;Räisnuddelen?;🍜
Polenta;polenta;Polenta
Grieß;semoule;Schmull
Tomaten getrocknet;tomates séchées;;🍅
Antipasti;antipasti;;🫒
Rote Linsen;lentilles corail;Rout Lënsen?;🫘
Erdnussöl;huile d'arachide;
Sesamöl;huile de sésame;Sesamueleg?
Worcestersauce;sauce Worcestershire;Worcestershirezooss
Tabasco;tabasco;
Sambal Oelek|Sriracha;sambal|sriracha;
Remoulade;rémoulade;
Grillsoße|Barbecuesauce;sauce barbecue;Barbecue-Zooss?
Salatdressing|Dressing;vinaigrette;Dressing|Dressingen
Bratensoße;sauce pour rôti|fond de sauce;Brodenzooss?
Ravioli (Dose);raviolis en boîte;Ravioli|Raviolien;🍝
Sauerkraut;choucroute;Sauerkraut|Mous|Sauermous
Rotkohl (Glas);chou rouge en bocal;
Erbsen und Möhren;petits pois carottes;Ierbessen a Muerten?
Pfifferlinge (Glas);girolles en bocal;;🍄
Ananas (Dose);ananas en boîte;;🍍
Pfirsiche (Dose);pêches au sirop;;🍑
Trockenobst;fruits séchés;
Nudeln|Pasta;pâtes;Nuddelen|Zoossen|Nuddel|Pasta;🍝
Spaghetti;spaghetti|spaghettis;Spaghetti;🍝
Penne;penne;;🍝
Lasagneplatten|Lasagne;lasagnes|feuilles de lasagne;Lasagne|Lasagnen;🍝
Reis;riz;Räis;🍚
Basmatireis;riz basmati;Basmatiräis?;🍚
Risottoreis;riz à risotto|riz arborio;Risottoräis?;🍚
Couscous;couscous;Couscous|Couscoussen
Bulgur;boulgour;
Quinoa;quinoa;
Linsen;lentilles;Lënsen|Lëns;🫘
Kichererbsen;pois chiches;Käicher|Kicherierbes|Kicherierbessen|Pois chiche|Pois-chichen;🫘
Kidneybohnen;haricots rouges;Kidneybounen?;🫘
Weiße Bohnen;haricots blancs;Wäiss Bounen?;🫘
Dosentomaten|Tomaten in Dosen|Gehackte Tomaten;tomates en conserve|tomates concassées;Tomaten a Stécker?;🍅
Passierte Tomaten|Passata;coulis de tomates|passata;;🍅
Tomatenmark;concentré de tomates;Tomatekonzentrat|Tomatekonzentrater|Tomatepüree|Tomatepüreeën;🍅
Tomatensauce|Nudelsauce;sauce tomate;Tomatenzooss|Tomatenzoossen|Tomatenzosen;🍅
Mais (Dose);maïs en boîte;;🌽
Thunfisch (Dose);thon en boîte;;🐟
Konserven|Dosen;conserves;Konserven
Suppe (Tüte)|Tütensuppe;soupe en sachet;Instantzopp?;🍲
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
Sojasoße|Sojasauce;sauce soja;Sojazooss?
Currypaste;pâte de curry;
Kokosmilch;lait de coco;Kokosmëllech?;🥥
Gurken (Glas)|Gewürzgurken;cornichons;Cornichonen?;🥒
Oliven (Glas);olives en bocal;;🫒
Kapern;câpres;Kapperen?
Pilze (Dose);champignons en boîte;;🍄
Apfelmus;compote|compote de pommes;Äppelmous|Äppelkompott|Äppelkompotten|Äppelkompotter;🍎
Instantnudeln;nouilles instantanées;Instantnuddelen?;🍜
Kartoffelpüree (Pulver);purée en flocons;Gromperepüree|Gromperepüreeën;🥔
Haferflocken;flocons d'avoine;Huewerflakelen?|Haferflacken?;🥣
Farfalle;;;🍝
Makkaroni;macaronis;;🍝
Vollkornnudeln;pâtes complètes;Vollkornnuddelen?;🍝
Glutenfreie Nudeln;pâtes sans gluten;Glutenfräi Nuddelen?;🍝
Jasminreis;riz jasmin;Jasmin-Räis?;🍚
Naturreis;riz complet;Vollkornräis?;🍚
Langkornreis;riz long grain;Laangkärräis?;🍚
Milchreis (roh);riz rond;Mëllechräis?;🍚
Sushireis;riz à sushi;Sushiräis?;🍣
Wildreis;riz sauvage;Wëllräis?;🍚
Express-Reis;riz express;Räis fir d'Mikrowell?;🍚
Hirse;millet;Hiirs?;🌾
Buchweizen;sarrasin;Bockweess?;🌾
Getrocknete Bohnen;haricots secs;Gedréchent Bounen?;🫘
Schälerbsen;pois cassés;Gespléckten Ierbessen?;
Kritharaki;orzo;;🍝
Udon-Nudeln;nouilles udon;Udon?;🍜
Perlgraupen;orge perlé;Gärestekären?;🌾
Geschälte Tomaten;tomates pelées;Geschielten Tomaten?;🥫
Ölsardinen;sardines en boîte;Sardinen an der Dous?;🐟
Makrele in der Dose;maquereaux en boîte;Makréil an der Dous?;🐟
Bohnen aus der Dose;haricots verts en conserve;Bounen an der Dous?;🥫
Gebackene Bohnen;haricots à la sauce tomate;Baked Beans?;🫘
Kichererbsen aus der Dose;pois chiches en conserve;Kichererbsen an der Dous?;🫘
Linsen aus der Dose;lentilles en conserve;Lënsen an der Dous?;🫘
Champignons aus der Dose;champignons en conserve;Champignonen an der Dous?;🍄
Obstkonserve;fruits au sirop;Uebst an der Dous?;🍑
Rotkohl im Glas;chou rouge cuisiné;Rout Kabes am Glas?;🥬
Silberzwiebeln;petits oignons au vinaigre;Silwerzwiebelen?;🧅
Artischockenherzen;cœurs d'artichauts;Artischockenhäerzer?;🫙
Gegrillte Paprika;poivrons grillés;;🫑
Jalapeños;;;🌶️
Rote Bete im Glas;betteraves au vinaigre;Rout Rommelen am Glas?;🫙
Dosensuppe;soupe en conserve;Zopp an der Dous?;🥫
Chili con Carne;;;🌶️
Würstchen im Glas;saucisses en bocal;Wirschtercher am Glas?;🌭
Corned Beef;corned-beef;;🥫
Leberpastete;pâté en boîte;Lebberpaté an der Dous?;🥫
Gefüllte Weinblätter;feuilles de vigne farcies;Gefëllte Wäibierblieder?;🍃
Mixed Pickles;pickles mélangés;;🫙
Kokoscreme;crème de coco;Kokosrumm?;🥥
Palmherzen;cœurs de palmier;Palmenhäerzer?;🫙
Bambussprossen;pousses de bambou;;🎋
Olivenpaste;tapenade;;🫒
Frittieröl;huile de friture;Fritürenueleg?;🍟
Walnussöl;huile de noix;Nossueleg;🫒
Ölspray;spray d'huile;Uelegspray?;🫒
Apfelessig;vinaigre de cidre;Äppelessëg?;🍶
Weißweinessig;vinaigre de vin blanc;Wäisswäinessëg?;🍶
Dijon-Senf;moutarde de Dijon;Dijonsenf?;🫙
Luxemburger Senf;moutarde luxembourgeoise;Lëtzebuerger Moutarde?;🫙
Maggi Würze;arôme Maggi;Maggi?;🍶
Piri-Piri;;;🌶️
Curryketchup;ketchup au curry;Curry-Ketchup?;🍅
Knoblauchsoße;sauce à l'ail;Knuewelekszooss?;🧄
Andalouse-Soße;sauce andalouse;Andalouse?;🍟
Samurai-Soße;sauce samouraï;Samurai?;🍟
Sauce Béarnaise;;Béarnaise?;🍶
Sauce Hollandaise;;Hollandaise?;🍶
Nudelsoße;sauce pour pâtes;Nuddelszooss?;🍝
Pesto im Glas;pesto en bocal;Pesto am Glas?;🌿
Hühnerbrühe;bouillon de volaille;Pouletsbouillon?;🐔
Meersalz;sel de mer;Mieresalz?;🧂
Pfeffermühle;moulin à poivre;Peffermillen;🧂
Cayennepfeffer;piment de Cayenne;Cayennepeffer?;🌶️
Kümmel;carvi;Kimmel;🫙
Zwiebelpulver;oignon en poudre;Zwiebelepulver?;🧅
Getrockneter Oregano;origan séché;Gedréchenten Oregano?;🌿
Getrockneter Thymian;thym séché;Gedréchenten Thymian?;🌿
Getrocknete Petersilie;persil séché;Gedréchent Péiterséileg?;🌿
Gewürznelken;clous de girofle;Neelchesnelken?;🫙
Sternanis;anis étoilé;Stärenanäis;⭐
Safran;;;🫙
Garam Masala;;;🫙
Grillgewürz;épices pour grillades;Grillgewierz?;🍖
Hähnchengewürz;épices pour poulet;Pouletsgewierz?;🍗
Fajita-Gewürz;épices fajitas;Fajita-Gewierz?;🌮
Taco-Schalen;coques à tacos;Taco-Shells?;🌮
Salsa;sauce salsa;;🍅
Chutney;;;🫙
Tahin;tahini;;🫙
Wasabi;;;🟢
Miso;;;🫙
Fischsauce;sauce de poisson;Fëschzooss?;🍶
Austernsauce;sauce d'huître;Austerezooss?;🍶
Süße Chilisoße;sauce chili douce;Séiss Chilizooss?;🌶️
Teriyaki-Soße;sauce teriyaki;Teriyaki?;🍶
Soßenbinder;liant pour sauces;Zoossbinder?;🥄
Light-Mayonnaise;mayonnaise allégée;;🫙
Aioli;;;🧄
`,
backen: `
Hefeteig;pâte levée;Hiefdeeg
Kokosraspel;noix de coco râpée;;🥥
Marzipan;pâte d'amande;Marzipan
Pinienkerne;pignons de pin;Pinienkären?
Sonnenblumenkerne;graines de tournesol;Sonneblummekären;🌻
Sesam;sésame;Seesam
Leinsamen;graines de lin;Fluesssom
Chiasamen;graines de chia;Chiasomen?
Vanille|Vanilleschote;vanille|gousse de vanille;Vanill|Vanillsstaang|Vanillsstaangen
Vanillepudding (Pulver)|Puddingpulver;flan en poudre;
Tortenguss;nappage;Glasur|Glasuren
Natron;bicarbonate;
Agavendicksaft;sirop d'agave;
Muffinförmchen;caissettes à muffins;Muffinsförmercher?;🧁
Gemüsebrühe (Pulver);bouillon en poudre;
Knoblauchpulver;ail en poudre;Knuewelekspulver?;🧄
Ingwerpulver;gingembre en poudre;
Kurkuma;curcuma;Gielwuerzel|Kurkuma
Kräuter der Provence;herbes de Provence;Provencekraider?;🌿
Pfefferkörner;poivre en grains;Pefferkär|Pefferkären
Mehl;farine;Miel;🌾
Weizenmehl;farine de blé;;🌾
Vollkornmehl;farine complète;Vollkarmiel;🌾
Zucker;sucre;Zocker
Puderzucker;sucre glace;Pudderzocker|Mielzocker
Brauner Zucker;sucre roux|cassonade;Brongen Zocker?
Vanillezucker;sucre vanillé;Vanillzocker
Backpulver;levure chimique;Backpulver
Trockenhefe;levure sèche|levure boulangère;Dréchen Hief?
Speisestärke;fécule|maïzena;Maisstäerkt
Kakao|Backkakao;cacao|cacao en poudre;Kakao
Schokotropfen;pépites de chocolat;Schockelasstéckercher?;🍫
Kuvertüre|Backschokolade;chocolat pâtissier;Bakschockela?;🍫
Mandeln;amandes;Mandelen|Mandel;🌰
Gemahlene Mandeln;poudre d'amandes|amandes en poudre;Gemuel Mandelen?;🌰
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
Sahnesteif;fixe-chantilly;Rummstabilisator?
Streusel|Zuckerstreusel;vermicelles|décorations;Streesel?
Lebensmittelfarbe;colorant alimentaire;Liewensmëttelfaarf?
Backpapier;papier cuisson;Bakpabeier
Weizenmehl Type 405;farine de blé T45;Miel Typ 405?;🌾
Dinkelmehl;farine d'épeautre;Dinkelmiel?;🌾
Roggenmehl;farine de seigle;Kornmiel?|Roggenmiel?;🌾
Mehl mit Backpulver;farine à gâteaux;Miel mat Bakpulver?;🌾
Kartoffelstärke;fécule de pomme de terre;Gromperestäerkt?;🥔
Feinzucker;sucre en poudre;Wäisse Zocker?;🍬
Würfelzucker;sucre en morceaux;Stéckerzocker;🍬
Gelierzucker;sucre gélifiant;Geléeszocker?;🍬
Süßstoff;édulcorant;Séissstoff?;🍬
Agar-Agar;;;🍮
Vanilleextrakt;extrait de vanille;Vanillextrakt?;🍦
Mandelblättchen;amandes effilées;Mandelblieder?;🌰
Gemahlene Haselnüsse;noisettes en poudre;Gemuel Hieselnëss?;🌰
Kandierte Früchte;fruits confits;Kandéiert Uebst?;🍒
Backmischung;préparation pour gâteau;Kuchmëschung?;🎂
Pfannkuchen-Mix;préparation pour crêpes;Paangecherdeeg (Pak)?;🥞
Tortendeko;décorations pour gâteau;Kuchdekoratioun?;🎂
Geburtstagskerzen;bougies d'anniversaire;Gebuertsdagsklengen?;🕯️
`,
fruehstueck: `
Porridge;porridge;;🥣
Granola|Knuspermüsli;granola|muesli croustillant;;🥣
Reiswaffeln;galettes de riz;Räiswaffelen?
Espresso;espresso;Espresso
Kaffeefilter;filtres à café;
Milchschokolade;chocolat au lait;Mëllechschockela;🍫
Zartbitterschokolade;chocolat noir;Donkel Schockela?;🍫
Lakritz;réglisse;Mokuch;🍬
Kekse (Schoko);biscuits au chocolat;;🍪
Kaffeesahne|Kondensmilch (Kaffee);crème à café;Kaffisrumm?;🥛
Grüner Tee;thé vert;Gréngen Téi?;🍵
Schwarztee;thé noir;;🍵
Müsli;muesli;Müsli|Müüsli|Müüslien;🥣
Cornflakes|Frühstücksflocken;céréales|corn flakes;Cornflakes;🥣
Marmelade|Konfitüre;confiture;Gebeess|Gebeesser;🫙
Honig;;Hunneg|Hunneger;🍯
Nutella|Schokocreme|Nussnougatcreme;pâte à tartiner|nutella;Schockelasbotter;🍫
Erdnussbutter;beurre de cacahuète;Erdnossbotter?;🥜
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
Ahornsirup;sirop d'érable;Siirop?;🍁
Gemahlener Kaffee;café moulu;Gemuelene Kaffi?;☕
Entkoffeinierter Kaffee;café décaféiné;Kaffi ouni Koffein?;☕
Pfefferminztee;infusion menthe;Péckelmënztéi?;🌿
Kamillentee;camomille;Kamillentéi;🌼
Früchtetee;infusion aux fruits;Uebsttéi?;🍓
Trinkschokolade;chocolat chaud en poudre;Waarm Schockela (Pulver)?;🍫
Kinderfrühstücksflocken;céréales pour enfants;Kannerzerealien?;🥣
Erdbeermarmelade;confiture de fraises;Äerdbiersgebeess;🍓
Aprikosenmarmelade;confiture d'abricots;Aprikosegebeess;🍑
Zwetschgenmus;confiture de quetsches;Quetschekraut;🟣
Orangenmarmelade;marmelade d'oranges;Orangemarmelad?;🍊
Spekulatiuscreme;pâte de spéculoos;Speculoospâte?;🍪
Zuckerrübensirup;sirop de Liège;Rommelekraut?;🍯
Tafel Schokolade;tablette de chocolat;Schockelaplack?;🍫
Schokoriegel;barres chocolatées;Schockelasriggelen?;🍫
Pfefferminzbonbons;pastilles à la menthe;Mënzpastillen?;🍬
Butterkekse;petits-beurre;Botterkichelcher?;🍪
Spekulatius;spéculoos;;🍪
Waffelkekse;gaufrettes;Waffelkichelcher?;🧇
Maria-Kekse;biscuits Maria;Maria-Kichelcher?;🍪
Brownies;;;🍫
Ostereier;œufs de Pâques;Ouschtereeër;🥚
Schokoladen-Nikolaus;saint-Nicolas en chocolat;Schockelaskleeschen?;🎅
Adventskalender;calendrier de l'Avent;Adventskalenner;📅
Haferkleie;son d'avoine;Hawerkläi?;🌾
Cremiger Honig;miel crémeux;Crémeg Hunneg?;🍯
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
Studentenfutter;mélange de fruits secs;Studentefudder?;🥜
Kekse (Snack);biscuits apéritif;;🍪
Paprikachips;chips paprika;;🥔
Chips gesalzen;chips nature;Chips mat Salz?;🥔
Stapelchips;chips en tube;;🥔
Nussmischung;mélange de noix;Nossmëschung?;🥜
Getrocknete Aprikosen;abricots secs;Gedréchent Abrikosen?;🍑
Backpflaumen;pruneaux;Gedréchent Quetschen?;🟣
Getrocknete Feigen;figues sèches;Gedréchent Figen?;🫐
Getrocknete Cranberrys;cranberries séchées;Gedréchent Cranberries?;🍒
Kernemischung;mélange de graines;Kären-Mëschung?;🌻
Kürbiskerne;graines de courge;Kürbiskären;🎃
Dips;sauces apéritif;;🥣
Beef Jerky;viande séchée;;🥩
Proteinriegel;barres protéinées;Proteinriggelen?;💪
`,
getraenke: `
Tomatensaft;jus de tomate;Tomatejus?;🧃
Traubensaft;jus de raisin;Drauwejus?;🧃
Kokoswasser;eau de coco;;🥥
Malzbier;bière de malt;Malzbéier?;🍺
Radler;panaché;Panaché;🍺
Cidre;cidre;Viz|Äppelviz
Portwein;porto;Portwäin?;🍷
Sherry;xérès;;🍷
Pastis;pastis;Pastis;🥃
Mirabellenschnaps|Schnaps;eau-de-vie|mirabelle;Drëpp|Mirabellendrëpp|Mirabellendrëppen|Drëppen;🥃
Sprudelwasser (Kasten);caisse d'eau;;💧
Leergut;vidanges|bouteilles consignées;Vidange;♻️
Wasser|Mineralwasser;eau|eau minérale;Waasser|Mineralwaasser;💧
Sprudelwasser;eau gazeuse|eau pétillante;Spruddelwaasser;💧
Stilles Wasser;eau plate;Waasser ouni Kuelesaier?;💧
Saft;jus;Jus|Saaft;🧃
Orangensaft;jus d'orange;Orangëjus;🧃
Apfelsaft;jus de pomme;Äppeljus;🧃
Apfelschorle;jus de pomme pétillant;Äppelschorle?;🧃
Multivitaminsaft;jus multivitaminé;Multivitaminjus?;🧃
Cola;coca|coca-cola|cola;Cola
Limonade|Limo;limonade|soda;Limonad
Eistee;thé glacé|ice tea;Icetea
Energy Drink;boisson énergisante;
Sirup (Getränk);sirop;
Bier;bière;Béier;🍺
Alkoholfreies Bier;bière sans alcool;Béier ouni Alkohol?;🍺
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
Kleine Wasserflaschen;petites bouteilles d'eau;Waasserfläschelcher?;💧
Wasser mit Geschmack;eau aromatisée;Aromatiséiert Waasser?;💧
Grapefruitsaft;jus de pamplemousse;Pampelmousejus?;🍊
Ananassaft;jus d'ananas;Ananasjus?;🍍
Nektar;nectar;;🧃
Cola light;;;🥤
Orangenlimonade;soda à l'orange;Orangina?;🍊
Zitronenlimonade;limonade citron;Zitrounelimonade?;🍋
Ginger Ale;;;
Sportgetränk;boisson isotonique;Sportsdrénk?;🏃
Kombucha;;;🫖
Eiskaffee;café glacé;Äiskaffi?;☕
Alkoholfreier Wein;vin sans alcool;Wäin ouni Alkohol?;🍷
Riesling;;;🥂
Grauburgunder;pinot gris;;🥂
Auxerrois;;;🥂
Elbling;;;🥂
Rivaner;;;🥂
Vinho Verde;;;🥂
Cava;;;🥂
Pils;bière blonde;;🍺
Craft-Bier;bière artisanale;Craft Béier?;🍺
Weizenbier;bière blanche;Weessbéier?;🍺
Abteibier;bière d'abbaye;Abteibéier?;🍺
Kasten Bier;casier de bière;Bak Béier?;🍻
Cognac;;;🥃
Wermut;martini;;🍸
Sangria;;;🍷
Glühwein;vin chaud;Glüwäin;🍷
`,
drogerie: `
Lippenpflege|Labello;baume à lèvres|stick lèvres;Lëppebalsam?;💄
Gesichtscreme;crème visage;Gesiichtscrème?
Haargel;gel cheveux;Hoergel?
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
Kinderzahnpasta;dentifrice pour enfants|dentifrice enfant;Kannerzännseef?|Kannerzanpasta?|Kannerzännpasta?;🪥
Zahnbürste|Zahnbürsten;brosse à dents;Zännbiischt|Zännbiischten;🪥
Zahnseide;fil dentaire;Zännseid?
Mundspülung;bain de bouche;Mondwaasser?
Duschgel;gel douche;Duschgel|Duschgellen
Shampoo;shampooing|shampoing;Shampoing|Shampoingen
Spülung|Haarspülung;après-shampooing;Chasse|Chassen
Seife|Handseife;savon;Seef;🧼
Deo|Deodorant;déodorant|déo;Deo
Rasierer|Rasierklingen;rasoirs|lames de rasoir;Gillette|Gilletten;🪒
Rasierschaum;mousse à raser;Raséierschaum?;🪒
Handcreme|Bodylotion|Körpercreme;crème pour les mains|lait corporel;
Sonnencreme;crème solaire;Sonnecrème|Sonnecrèmen
Wattestäbchen;cotons-tiges;Ouerestäbchen|Ouerestäbercher
Wattepads;cotons démaquillants;
Binden;serviettes hygiéniques;
Tampons;tampons;Tampon|Tamponen
Pflaster;pansements;Plooschter|Plooschteren;🩹
Haargummis;élastiques à cheveux;Hoergummien?
Kontaktlinsenmittel;produit lentilles;
Schmerztabletten|Paracetamol;paracétamol|antidouleur;Aspegic|Aspegicken|Aspirin|Aspirinnen|Aspro|Asproen;💊
Nagellackentferner;dissolvant;Dissolvant|Dissolvanten|Nagellackentferner;💅
Abschminktücher;lingettes démaquillantes;
Make-up;maquillage;Makeup|Maquillage;💄
Flüssigseife;savon liquide;Flëssegsaif?;🧼
After Sun;après-soleil;;☀️
Abschminke;démaquillant;Ofschminkmëttel?;🧴
Aftershave;après-rasage;;🧴
Aufsteckbürsten;brossettes de rechange;Ersatzbiischten?;🦷
Slipeinlagen;protège-slips;;🩸
Feuchtes Toilettenpapier;papier toilette humide;Fiichten Toilettepabeier?;🧻
Kondome;préservatifs;Kondomer;🛡️
Handdesinfektion;gel hydroalcoolique;Händdesinfektioun?;🧴
Parfüm;;;🌸
Kontaktlinsenlösung;solution pour lentilles;Kontaktlënse-Léisung?;👁️
Fußcreme;crème pour les pieds;Fousscrème?;🦶
Augentropfen;gouttes pour les yeux;Auendrëpsen?;👁️
`,
haushalt: `
Spülbürste;brosse vaisselle;Spullbiischt|Spullbiischten
Besen;balai;Biesem|Biesemen|Biischt|Biischten|Kierbiischt|Kierbiischten;🧹
Wischmopp|Mopp;serpillère|balai serpillère;Mopp|Moppen
Staubsaugerbeutel;sacs aspirateur;Staubsaugerbeidelen?
Kalkreiniger;anti-calcaire;
Backofenreiner|Backofenspray;nettoyant four;
Ofenanzünder|Grillanzünder;allume-feu;Grillanzënner?;🔥
Wäscheklammern;pinces à linge;Klam|Klamen|Klamer|Klameren
Kleiderbügel;cintres;
Pfandflaschen;bouteilles consignées (vides);Eidel Fläschen zréck?;♻️
Schuhcreme;cirage;Schongwichs|Schongwichsen|Wichs|Wichsen;👞
Geschenkpapier;papier cadeau;Kaddospabeier|Kaddospabeieren;🎁
Briefmarken;timbres;Käppchen|Käppercher|Timber|Timberen;✉️
Spülmittel;liquide vaisselle;Spullmëttel|Spullmëttelen
Spülmaschinentabs|Tabs;pastilles lave-vaisselle|tablettes lave-vaisselle;Spullmaschinnstabletten?
Klarspüler;liquide de rinçage;Klorspullmëttel?
Spülmaschinensalz;sel lave-vaisselle;Spullmaschinnssalz?
Waschmittel;lessive;Wäschmëttel|Wäschpolver|Wäschmëttelen;🧺
Weichspüler;adoucissant;;🧺
Fleckentferner;détachant;Fleckewaasser;🧺
Allzweckreiniger;nettoyant multi-usage;Allzweckbotzmëttel?
Glasreiniger;nettoyant vitres;Fënsterbotzmëttel?
Badreiniger;nettoyant salle de bain;Buedzëmmerbotzmëttel?
WC-Reiniger;nettoyant WC|gel WC;Toilettebotzmëttel?
Entkalker;détartrant;
Bleiche;eau de javel;Javel?
Schwämme|Schwamm;éponges|éponge;Schwämm|Schwamp;🧽
Putzlappen|Lappen;chiffons|lavettes;Fatz|Fatzen|Lomp|Lompen;🧽
Mikrofasertücher;chiffons microfibre;;🧽
Müllbeutel|Mülltüten;sacs poubelle;Dreckstuten|Dreckstut;🗑️
Gelbe Säcke|Blaue Säcke|Valorlux;sacs Valorlux|sacs bleus;Valorlux-Säck?;🗑️
Alufolie;papier aluminium|papier alu;Sëlwerpabeier
Frischhaltefolie;film alimentaire;Frëschhaltfolie?
Gefrierbeutel;sacs congélation;Gefréierbeidelen?
Butterbrotpapier;papier sulfurisé;
Batterien;piles;Batterien|Batterie;🔋
Glühbirne|Leuchtmittel;ampoule;;💡
Kerzen;bougies;Käerzen|Käerz;🕯️
Streichhölzer;allumettes;Fixfeier;🔥
Servietten;serviettes|serviettes en papier;Zerwéit|Zerwéiten
Pappteller;assiettes en carton;Pabeierstellere?
Grillkohle;charbon de bois;Holzkuel?;🔥
Gefrierdosen|Dosen;boîtes de conservation;
Handschuhe (Putz);gants de ménage;Händsch|Händschen;🧤
Duftkerze|Raumduft;désodorisant;Raumspray?;🕯️
Insektenspray;insecticide;Insektegëft|Insektegëfter|Insektizid|Insektiziden;🦟
Klebeband;ruban adhésif|scotch;Pech|Pechpabeier|Scotch|Tape
Waschmittel-Caps;capsules de lessive;Wäschpods?;👕
Waschpulver;lessive en poudre;;👕
Feinwaschmittel;lessive délicate;Fäinwäschmëttel?;👚
Farbfangtücher;lingettes anti-décoloration;Faarffänkdicher?;🧻
WC-Steine;blocs WC;WC-Steen?;🚽
Bodenreiniger;nettoyant sol;Buedembotzmëttel?;🧹
Essigreiniger;vinaigre ménager;Essegbotzmëttel?;🍶
Scheuerschwämme;éponges grattantes;Schwämm mat Kratzsäit?;🧽
Desinfektionstücher;lingettes désinfectantes;Desinfektiounsdicher?;🧻
Frühstücksbeutel;sachets alimentaires;Butteramsbeidelen?;🥪
Zipbeutel;sacs zip;Zip-Beidelen?;🛍️
Becher;gobelets;Bechere?;🥤
Strohhalme;pailles;Stréihällemer?;🥤
Biomüllbeutel;sacs compostables;Biobeidelen?;🌱
Feuerzeug;briquet;;🔥
Teelichter;bougies chauffe-plat;Téiliichter?;🕯️
Kleber;colle;Lemm?;🧴
Glückwunschkarte;carte de vœux;Gléckwonschkaart?;💌
Blumen;fleurs;Blummen;💐
Blumenerde;terreau;Blummenäerd?;🪴
Bügelwasser;eau de repassage;Bügelwaasser?;👔
Wischmopp-Ersatz;recharge de serpillière;Wëschmopp (Ersatz)?;🧹
Streusalz;sel de déneigement;Streesalz;❄️
Scheibenwischwasser;lave-glace;Scheiweflëssegkeet?;🚗
`,
baby: `
Babyshampoo;shampooing bébé;Puppelchesshampoing?
Fläschchen;biberon;Biberon|Biberonen|Fläsch|Fläschen
Badewasser-Zusatz;bain bébé;
Windeln;couches;Wëndelen
Feuchttücher;lingettes;Lingetten?|Fiicht Dicher?
Babybrei|Gläschen;petits pots;Kippchen|Kippercher
Babymilch|Pre-Milch;lait infantile|lait bébé;
Schnuller;tétine;Suckel|Suckelen
Babycreme|Wundschutzcreme;crème change;Wonnecrème?
Baby-Feuchttücher;lingettes bébé;Puppelchesdicher?;🧻
Babysnacks;biscuits bébé;Puppelchessnacks?;🍪
Quetschies;gourdes de compote;Uebstpüree-Täschelcher?;🍏
Babyöl;huile bébé;Puppelchesueleg?;🧴
Windelbeutel;sacs à couches;Wëndelbeidelen?;🛍️
Schwimmwindeln;couches de bain;Schwammwëndelen?;🏊
Höschenwindeln;culottes d'apprentissage;Pull-ups?;👶
Zahnungsgel;gel dentaire bébé;Zännungsgel?;🦷
Stilleinlagen;coussinets d'allaitement;;🤱
Kochsalzlösung;sérum physiologique;Salzléisung?;💧
`,
tier: `
Katzenleckerli;friandises chat;;🐱
Hundeleckerli;friandises chien;;🐶
Kauknochen;os à mâcher;;🦴
Fischfutter;nourriture poissons;Fëschfudder?;🐠
Katzenfutter;nourriture pour chats|croquettes chat;Kazefudder?;🐱
Hundefutter;nourriture pour chiens|croquettes chien;Hondsfudder?;🐶
Katzenstreu;litière;Kazestreisel?;🐱
Leckerli|Tiersnacks;friandises pour animaux;Leckerli|Leckerlien
Vogelfutter;graines pour oiseaux;Vulleffudder?;🐦
Katzentrockenfutter;croquettes pour chat;Dréchent Kazefudder?;🐱
Katzennassfutter;pâtée pour chat;Kazefudder an Dosen?;🐱
Katzensnacks;friandises pour chat;Kazesnacks?;🐱
Hundetrockenfutter;croquettes pour chien;Dréchent Hondsfudder?;🐶
Hundenassfutter;pâtée pour chien;Hondsfudder an Dosen?;🐶
Hundekotbeutel;sacs à crottes;Hondsbeidelen?;💩
Kaninchenfutter;nourriture pour lapins;Hasefudder?;🐰
Heu;foin;Hee;🌾
Stroh;paille;Stréi;🌾
Kaninchenstreu;litière pour lapins;Kanéngchesstreisel?|Hasestreisel?;🐰
Tierspielzeug;jouet pour animaux;Déierespillsaach?;🧸
Flohmittel;antipuces;Fléimëttel?;🐾
`,
sonstiges: `
Einkaufstaschen;sacs de courses;Akafstuten;🛍️
Zeitung;journal;;📰
Zeitschrift;magazine;Magazin?;📖
Geschenkkarte;carte cadeau;Kaddosbong?;🎁
Handyguthaben;recharge téléphone;Handysguthaben?;📱
`,
};
