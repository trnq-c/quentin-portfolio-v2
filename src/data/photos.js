export const regions = [
  { key: "all",       label: "Tout" },
  { key: "indonesie", label: "Indonésie" },
  { key: "turquie",   label: "Turquie" },
  { key: "japon",     label: "Japon" },
];

// Dégradés de chargement (affichés brièvement derrière la photo)
const PH = {
  indonesie: "radial-gradient(120% 90% at 60% 20%, rgba(214,150,80,0.30), transparent 56%), linear-gradient(165deg, #1a140d, #0b0a09)",
  turquie:   "radial-gradient(120% 90% at 50% 24%, rgba(96,116,150,0.28), transparent 56%), linear-gradient(180deg, #0f1218, #0a0a0b)",
  japon:     "radial-gradient(120% 100% at 50% 24%, rgba(180,80,80,0.26), transparent 56%), linear-gradient(170deg, #170f12, #0a0909)",
};

export const photos = [
  // INDONÉSIE
  { id: "id-bali-lever", region: "indonesie", place: "Bali",       title: "Lever de soleil sur la mer", ar: 0.67, ph: PH.indonesie },
  { id: "id-jogja-nuit", region: "indonesie", place: "Yogyakarta", title: "Nuit à Jogja",               ar: 1.66, ph: PH.indonesie },
  { id: "id-chevaux",    region: "indonesie", place: "Java",       title: "Chevaux sur la plage",       ar: 1.50, ph: PH.indonesie },
  { id: "id-route",      region: "indonesie", place: "Java",       title: "Route au crépuscule",        ar: 2.01, ph: PH.indonesie },

  // TURQUIE
  { id: "tr-lanternes",  region: "turquie",   place: "Istanbul",   title: "Lanternes du Grand Bazar",   ar: 0.67, ph: PH.turquie },
  { id: "tr-cornedor",   region: "turquie",   place: "Istanbul",   title: "La Corne d'Or",              ar: 1.50, ph: PH.turquie },
  { id: "tr-plafond",    region: "turquie",   place: "Istanbul",   title: "Plafond de lumières",        ar: 1.50, ph: PH.turquie },

  // JAPON
  { id: "jp-mille-torii", region: "japon",    place: "Kyoto",      title: "Mille torii",                ar: 0.67, ph: PH.japon },
  { id: "jp-bambous",     region: "japon",    place: "Kyoto",      title: "Sous les bambous",           ar: 0.75, ph: PH.japon },
  { id: "jp-sensoji",     region: "japon",    place: "Tokyo",      title: "Senso-ji",                   ar: 1.50, ph: PH.japon },
  { id: "jp-promeneurs",  region: "japon",    place: "Kyoto",      title: "Deux promeneurs",            ar: 1.33, ph: PH.japon },
  { id: "jp-tokyotower",  region: "japon",    place: "Tokyo",      title: "Tokyo Tower, vertige",       ar: 0.67, ph: PH.japon },
  { id: "jp-quiet",       region: "japon",    place: "Japon",      title: "The Quiet Professionals",    ar: 0.75, ph: PH.japon },
];
