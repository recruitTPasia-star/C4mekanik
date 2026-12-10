const C4_CONFIG = {
  title: "Tes Pemahaman Mekanik (C4)",
  durationSec: 30 * 60, // Ubah angka 30 sesuai durasi menit di buku tes
  instructionImage: "c4_instruksi.png",
  instructionHTML: `
    <p>Tes ini mengukur pemahaman Anda terhadap prinsip-prinsip mekanika, fisika dasar, dan cara kerja alat-alat teknik.</p>
    <p>Perhatikan gambar pada setiap nomor dengan teliti, lalu pilih satu jawaban yang paling tepat (<strong>A, B, atau C</strong>).</p>
    <p><em>Periksa gambar contoh di atas sebelum menekan tombol mulai. Waktu berjalan otomatis setelah tes dimulai.</em></p>
  `
};

// ISI 68 KUNCI JAWABAN DI SINI (Ganti huruf "A" sesuai kunci asli buku C4)
const C4_KEYS = [
  // No. 1 - 10
  "A", "B", "C", "A", "B", "C", "A", "B", "C", "A",
  // No. 11 - 20
  "A", "B", "C", "A", "B", "C", "A", "B", "C", "A",
  // No. 21 - 30
  "A", "B", "C", "A", "B", "C", "A", "B", "C", "A",
  // No. 31 - 40
  "A", "B", "C", "A", "B", "C", "A", "B", "C", "A",
  // No. 41 - 50
  "A", "B", "C", "A", "B", "C", "A", "B", "C", "A",
  // No. 51 - 60
  "A", "B", "C", "A", "B", "C", "A", "B", "C", "A",
  // No. 61 - 68
  "A", "B", "C", "A", "B", "C", "A", "B"
];

// Generator otomatis 68 soal (c4_1.png s/d c4_68.png)
const C4_QUESTIONS = C4_KEYS.map((k, index) => {
  const num = index + 1;
  return {
    no: num,
    q: `Soal Nomor ${num}: Perhatikan gambar berikut dan pilih jawaban yang paling tepat.`,
    image: `c4_${num}.png`,
    options: ["A", "B", "C"],
    key: k.toUpperCase()
  };
});
