// Full menu data — Menù Invernale 2026/2027 (from the owner's PDF).
// Dish names & descriptions kept in Italian (culinary convention).
// Section titles are localized in translations via `sectionKey`.
// star: true = asterisk in the printed menu (may be frozen/abbattuto).

export const cucina = [
  {
    section: "Antipasti",
    items: [
      { n: "Tagliere di salumi e formaggi", d: "Con gnocco fritto", p: "18,00", star: true },
      { n: "Polipetti al sugo", d: "Accompagnati da frittelle alle alghe", p: "14,00", star: true },
      { n: "Tortino di polenta croccante", d: "Fonduta di formaggio e funghi porcini", p: "14,00", star: true },
      { n: "Tagliere di pane carasau", d: "Pecorino fuso e miele", p: "12,00", star: true },
      { n: "Stick di Brie fritto", d: "Marmellata ai frutti di bosco", p: "10,00", star: true },
    ],
  },
  {
    section: "Primi Piatti",
    items: [
      { n: "Risotto alla crema di zucca", d: "Salsiccia e fonduta di Brie", p: "20,00", star: true },
      { n: "Pappardelle al ragù di cinghiale", d: "", p: "18,00", star: true },
      { n: "Scialatielli cacio e pepe", d: "", p: "16,00", star: true },
      { n: "Gnocchi di castagne", d: "Crema di Taleggio e speck", p: "18,00", star: true },
      { n: "Casoncelli alla bergamasca", d: "Burro, salvia e pancetta croccante", p: "16,00", star: true },
      { n: "Paccheri con pomodorini confit", d: "Gamberoni e scorza di lime", p: "18,00", star: true },
    ],
  },
  {
    section: "Secondi Piatti",
    items: [
      { n: "Parmigiana di melanzane", d: "", p: "14,00", star: true },
      { n: "Ribs BBQ al miele", d: "Con patatine rustiche", p: "22,00", star: true },
      { n: "Salsiccia di pecora", d: "Accompagnata da insalata di finocchi", p: "17,00", star: true },
      { n: "Tagliata di fassona", d: "Rucola e grana", p: "20,00", star: true },
      { n: "Fritto misto di mare", d: "", p: "18,00", star: true },
    ],
  },
  {
    section: "Contorni",
    items: [
      { n: "Verdure miste grigliate", d: "", p: "6,00" },
      { n: "Patatine fritte", d: "", p: "6,00" },
      { n: "Insalata mista", d: "", p: "8,00" },
      { n: "Onion rings", d: "", p: "7,00" },
      { n: "Patatine rustiche", d: "", p: "7,00" },
    ],
  },
  {
    section: "Dolci",
    items: [
      { n: "Tortino con cuore morbido al cioccolato/pistacchio", d: "", p: "6,00", star: true },
      { n: "Tiramisù della casa", d: "", p: "6,00", star: true },
      { n: "Crema Catalana", d: "", p: "6,00", star: true },
      { n: "Seadas sarda", d: "Miele e zucchero a velo", p: "6,00", star: true },
      { n: "Gelato al pistacchio", d: "Olio EVO e sale nero", p: "6,00", star: true },
    ],
  },
];

export const pizza = [
  {
    section: "Le Speciali",
    items: [
      { n: "Prosciutto crudo e bufala", d: "Pomodoro, mozzarella di bufala e prosciutto crudo", p: "11,00" },
      { n: "Rustica", d: "Pomodoro, mozzarella, pancetta e cipolle", p: "8,50" },
      { n: "Salsiccia e peperoni", d: "Pomodoro, mozzarella, salsiccia e peperoni", p: "9,50" },
      { n: "Salentina", d: "Pomodoro, tonno, pomodori secchi, olive nere, capperi e cipolle", p: "10,00" },
      { n: "Porcini e guanciale", d: "Pomodoro, mozzarella, porcini e guanciale", p: "10,00" },
      { n: "Salsiccia e friarielli", d: "Mozzarella, salsiccia e friarielli", p: "10,00" },
      { n: "Nanetta (STAFF)", d: "Mozzarella, taleggio, brie, zola e salame piccante", p: "12,00" },
      { n: "Nene (STAFF)", d: "Mozzarella, prosciutto cotto e mais", p: "8,50" },
      { n: "Wolka (STAFF)", d: "Pomodoro, mozzarella, salsiccia, porcini, zola e cipolla", p: "12,00" },
      { n: "CEO (STAFF)", d: "Pomodoro, mozzarella, nduja, rucola, pomodorini e burrata", p: "8,50" },
      { n: "Yaya (STAFF)", d: "Mozzarella, brié, guanciale e miele", p: "11,00" },
      { n: "Il Pizzone (per 2 persone)", d: "Ingredienti a scelta", p: "22,00" },
    ],
  },
  {
    section: "Le Classiche",
    items: [
      { n: "Marinara", d: "Pomodoro, olio all'aglio e origano", p: "5,00" },
      { n: "Margherita", d: "Pomodoro e mozzarella", p: "6,00" },
      { n: "Prosciutto cotto", d: "Pomodoro, mozzarella e prosciutto cotto", p: "7,00" },
      { n: "Prosciutto e funghi", d: "Pomodoro, mozzarella, prosciutto cotto e funghi", p: "8,00" },
      { n: "Tonno e cipolle", d: "Pomodoro, mozzarella, tonno e cipolle", p: "8,50" },
      { n: "Speck e zola", d: "Pomodoro, mozzarella, speck e zola", p: "8,50" },
      { n: "Capricciosa", d: "Pomodoro, mozzarella, prosciutto cotto, funghi, carciofi e olive nere", p: "9,50" },
      { n: "Vegetariana", d: "Pomodoro, mozzarella, zucchine, melanzane, peperoni", p: "9,00" },
      { n: "Prosciutto crudo", d: "Pomodoro, mozzarella e prosciutto crudo", p: "9,00" },
      { n: "Würstel e patatine", d: "Pomodoro, mozzarella würstel e patatine", p: "8,50" },
      { n: "Napoli", d: "Pomodoro, mozzarella e acciughe", p: "8,00" },
      { n: "Quattro formaggi", d: "Mozzarella, taleggio, gorgonzola e brie", p: "9,00" },
      { n: "Romana", d: "Pomodoro, mozzarella olive nere, acciughe e capperi", p: "8,50" },
      { n: "Primavera", d: "Pomodoro, mozzarella, rucola e pomodorini", p: "9,00" },
    ],
  },
  {
    section: "Le Piccanti",
    items: [
      { n: "Diavola", d: "Pomodoro, mozzarella e salame piccante", p: "8,00" },
      { n: "Inferno", d: "Pomodoro, mozzarella, salame piccante, zola, cipolle e peperoncino", p: "11,00" },
      { n: "Tre Porcellini", d: "Pomodoro, mozzarella, prosciutto cotto, salsiccia e salame piccante", p: "10,00" },
      { n: "San Luca", d: "Pomodoro, mozzarella, nduja, cipolle e olive nere", p: "9,00" },
    ],
  },
  {
    section: "I Calzoni",
    items: [
      { n: "Calzone liscio", d: "Pomodoro, mozzarella e prosciutto cotto", p: "7,00" },
      { n: "Calzone farcito", d: "Pomodoro, mozzarella, prosciutto cotto, funghi e carciofi", p: "8,50" },
      { n: "Calzone a scelta", d: "Scegli la pizza che preferisci e richiedila in stile calzone", p: "10,00" },
    ],
  },
  {
    section: "Le Focacce",
    items: [
      { n: "Cunzata", d: "Rucola, tonno, acciughe, pomodorini secchi, capperi, olive nere e bufala", p: "12,00" },
      { n: "Golosa", d: "Prosciutto crudo, pomodorini, rucola, grana e aceto balsamico", p: "12,00" },
      { n: "Double crazy (Doppio impasto chiuso)", d: "Mozzarella, salsiccia, peperoni, cipolle e salame piccante", p: "14,00" },
      { n: "La leggera", d: "Carpaccio di zucchine, stracciatella, olive taggiasche e pomodorini", p: "12,00" },
    ],
  },
];

export const vini = [
  {
    section: "Bollicine",
    wine: true,
    items: [{ n: "Montelliana DOC", bottle: "22,00", glass: "3,50" }],
  },
  {
    section: "Vini Bianchi",
    wine: true,
    items: [
      { n: "Pinot Grigio", bottle: "19,00", glass: "3,00" },
      { n: "Vermentino IGP del Salento", bottle: "19,00", glass: "3,00" },
      { n: "Chardonnay Doc", bottle: "20,00", glass: "3,50" },
      { n: "Ribolla Gialla", bottle: "20,00", glass: "3,50" },
      { n: "Falanghina Beneventano", bottle: "24,00", glass: "4,00" },
    ],
  },
  {
    section: "Vini Rosati",
    wine: true,
    items: [{ n: "Corte delle Rose", bottle: "22,00", glass: "3,50" }],
  },
  {
    section: "Vini Rossi",
    wine: true,
    items: [
      { n: "Barbera del Piemonte", bottle: "18,00", glass: "2,50" },
      { n: "Nero d'Avola Sicilia DOC", bottle: "22,00", glass: "3,50" },
      { n: "Primitivo di Puglia IGP", bottle: "22,00", glass: "3,50" },
      { n: "Negroamaro IGP del Salento", bottle: "22,00", glass: "3,50" },
      { n: "Chianti Superiore", bottle: "24,00", glass: "4,00" },
      { n: "Morellino di Scansano", bottle: "24,00", glass: "4,00" },
      { n: "Valpolicella Ripasso", bottle: "39,00", glass: "6,00" },
    ],
  },
  {
    section: "Vini alla Spina",
    wine: true,
    items: [
      { n: "Vino Bianco frizzante", bottle: "16,00 / L", glass: "2,50" },
      { n: "Vino Rosso Merlot", bottle: "16,00 / L", glass: "2,50" },
    ],
  },
];
