/**
 * Bank Soal Pretest Prasyarat Sifat Koligatif Larutan
 * Total: 10 Soal Pilihan Ganda
 */
export const PRETEST_QUESTIONS = [
  {
    id: 1,
    topic: "Konsep Mol",
    bloomLevel: "C3",
    question: "Jumlah mol yang terdapat dalam 4 gram NaOH (Mr = 40) adalah ...",
    options: [
      { key: "A", text: "0,01 mol" },
      { key: "B", text: "0,1 mol" },
      { key: "C", text: "1 mol" },
      { key: "D", text: "10 mol" }
    ],
    correctKey: "B",
    explanation: "Jumlah mol dihitung dengan rumus n = massa / Mr = 4 gram / 40 gram/mol = 0,1 mol."
  },
  {
    id: 2,
    topic: "Satuan Konsentrasi: Molaritas",
    bloomLevel: "C3",
    question: "Sebanyak 20 gram NaOH (Mr = 40) dilarutkan dalam air hingga volume larutan 500 mL. Molaritas larutan tersebut adalah ...",
    options: [
      { key: "A", text: "0,25 M" },
      { key: "B", text: "0,5 M" },
      { key: "C", text: "1 M" },
      { key: "D", text: "2 M" }
    ],
    correctKey: "C",
    explanation: "Mol NaOH (n) = 20 / 40 = 0,5 mol. Volume larutan (V) = 500 mL = 0,5 L. Molaritas M = n / V = 0,5 mol / 0,5 L = 1 M."
  },
  {
    id: 3,
    topic: "Satuan Konsentrasi: Molalitas",
    bloomLevel: "C3",
    question: "Sebanyak 12 gram urea (Mr = 60) dilarutkan dalam 400 gram air. Molalitas larutan tersebut adalah ...",
    options: [
      { key: "A", text: "0,03 m" },
      { key: "B", text: "0,2 m" },
      { key: "C", text: "0,5 m" },
      { key: "D", text: "0,6 m" }
    ],
    correctKey: "C",
    explanation: "Mol urea (n) = 12 / 60 = 0,2 mol. Massa pelarut air (p) = 400 gram = 0,4 kg. Molalitas m = n / kg pelarut = 0,2 mol / 0,4 kg = 0,5 m."
  },
  {
    id: 4,
    topic: "Satuan Konsentrasi: Fraksi Mol",
    bloomLevel: "C3",
    question: "Larutan dibuat dari 2 mol zat terlarut dan 8 mol air. Fraksi mol zat terlarut adalah ...",
    options: [
      { key: "A", text: "0,20" },
      { key: "B", text: "0,25" },
      { key: "C", text: "0,80" },
      { key: "D", text: "4,00" }
    ],
    correctKey: "A",
    explanation: "Fraksi mol zat terlarut (Xt) = n_terlarut / (n_terlarut + n_pelarut) = 2 / (2 + 8) = 2 / 10 = 0,20."
  },
  {
    id: 5,
    topic: "Pengenceran Larutan",
    bloomLevel: "C3",
    question: "Sebanyak 100 mL larutan HCl 2 M diencerkan dengan menambahkan air hingga volume 400 mL. Molaritas larutan setelah pengenceran adalah ...",
    options: [
      { key: "A", text: "0,25 M" },
      { key: "B", text: "0,5 M" },
      { key: "C", text: "1 M" },
      { key: "D", text: "8 M" }
    ],
    correctKey: "B",
    explanation: "Menggunakan rumus pengenceran M₁ × V₁ = M₂ × V₂: 2 M × 100 mL = M₂ × 400 mL, sehingga M₂ = 200 / 400 = 0,5 M."
  },
  {
    id: 6,
    topic: "Elektrolit dan Nonelektrolit",
    bloomLevel: "C2",
    question: "Pasangan zat berikut yang keduanya termasuk non-elektrolit adalah ...",
    options: [
      { key: "A", text: "NaCl dan HCl" },
      { key: "B", text: "glukosa dan urea" },
      { key: "C", text: "NaOH dan glukosa" },
      { key: "D", text: "CH₃COOH dan urea" }
    ],
    correctKey: "B",
    explanation: "Glukosa dan urea adalah senyawa kovalen molekuler yang tidak terionisasi dalam air, sehingga keduanya merupakan larutan non-elektrolit. NaCl, HCl, dan NaOH adalah elektrolit kuat, sedangkan CH₃COOH adalah elektrolit lemah."
  },
  {
    id: 7,
    topic: "Ionisasi Larutan Elektrolit",
    bloomLevel: "C2",
    question: "Jika Al₂(SO₄)₃ terionisasi sempurna dalam air, jumlah seluruh ion yang dihasilkan dari satu satuan rumus Al₂(SO₄)₃ adalah ...",
    options: [
      { key: "A", text: "2" },
      { key: "B", text: "3" },
      { key: "C", text: "4" },
      { key: "D", text: "5" }
    ],
    correctKey: "D",
    explanation: "Reaksi ionisasi sempurna: Al₂(SO₄)₃ → 2 Al³⁺ + 3 SO₄²⁻. Jumlah seluruh ion yang dihasilkan adalah 2 + 3 = 5 ion."
  },
  {
    id: 8,
    topic: "Kepolaran dan Kelarutan",
    bloomLevel: "C2",
    question: "Gula pasir mudah larut dalam air, sedangkan minyak goreng tidak. Penyebabnya adalah ...",
    options: [
      { key: "A", text: "gula lebih berat daripada minyak" },
      { key: "B", text: "gula dan air sama-sama polar, sedangkan minyak bersifat nonpolar" },
      { key: "C", text: "minyak bereaksi dengan air membentuk lapisan" },
      { key: "D", text: "gula dan minyak memiliki titik didih yang sama" }
    ],
    correctKey: "B",
    explanation: "Sesuai prinsip 'like dissolves like', zat polar mudah larut dalam pelarut polar. Gula dan air sama-sama bersifat polar sehingga mudah bercampur, sedangkan minyak bersifat nonpolar sehingga tidak larut dalam air."
  },
  {
    id: 9,
    topic: "Tekanan Uap dan Titik Didih",
    bloomLevel: "C2",
    question: "Suatu zat cair mendidih ketika ...",
    options: [
      { key: "A", text: "suhunya mencapai 100 °C, apa pun zat cairnya" },
      { key: "B", text: "terbentuk gelembung udara di dasar wadah" },
      { key: "C", text: "tekanan uap jenuhnya sama dengan tekanan udara di sekitarnya" },
      { key: "D", text: "seluruh molekulnya telah berubah menjadi gas" }
    ],
    correctKey: "C",
    explanation: "Zat cair mendidih ketika tekanan uap jenuh cairan sama dengan tekanan udara luar di sekitarnya."
  },
  {
    id: 10,
    topic: "Osmosis dan Membran Semipermeabel",
    bloomLevel: "C2",
    question: "Setangkai bayam yang layu direndam dalam air tawar selama beberapa jam, lalu menjadi segar kembali. Peristiwa ini terjadi karena ...",
    options: [
      { key: "A", text: "zat terlarut dalam sel keluar menuju air sehingga sel mengempis" },
      { key: "B", text: "air masuk ke dalam sel melalui membran semipermeabel, karena konsentrasi zat terlarut di dalam sel lebih tinggi daripada di luar sel" },
      { key: "C", text: "air masuk ke dalam sel, karena konsentrasi zat terlarut di luar sel lebih tinggi daripada di dalam sel" },
      { key: "D", text: "air dan zat terlarut berpindah dalam jumlah sama sehingga sel tidak berubah" }
    ],
    correctKey: "B",
    explanation: "Pada peristiwa osmosis, pelarut air bergerak dari larutan yang lebih encer (air tawar di luar sel) menuju larutan yang lebih pekat (cairan di dalam sel bayam) melalui membran semipermeabel sehingga sel kembali tegang dan segar."
  }
];
