const C4_NORMA_TABLE = [
  { min: 55, max: 68, p: 99, code: "BS", label: "BS (Baik Sekali)" },
  { min: 51, max: 54, p: 95, code: "BS", label: "BS (Baik Sekali)" },
  { min: 50, max: 50, p: 90, code: "B",  label: "B (Baik)" },
  { min: 48, max: 49, p: 85, code: "B",  label: "B (Baik)" },
  { min: 47, max: 47, p: 80, code: "B",  label: "B (Baik)" },
  { min: 46, max: 46, p: 75, code: "S+", label: "S+ (Sedang Atas)" },
  { min: 44, max: 45, p: 70, code: "S+", label: "S+ (Sedang Atas)" },
  { min: 43, max: 43, p: 65, code: "S+", label: "S+ (Sedang Atas)" },
  { min: 41, max: 42, p: 60, code: "S",  label: "S (Sedang)" },
  { min: 40, max: 40, p: 55, code: "S",  label: "S (Sedang)" },
  { min: 39, max: 39, p: 50, code: "S",  label: "S (Sedang)" },
  { min: 38, max: 38, p: 45, code: "S",  label: "S (Sedang)" },
  { min: 37, max: 37, p: 40, code: "S",  label: "S (Sedang)" },
  { min: 36, max: 36, p: 35, code: "S-", label: "S- (Sedang Bawah)" },
  { min: 35, max: 35, p: 30, code: "S-", label: "S- (Sedang Bawah)" },
  { min: 34, max: 34, p: 25, code: "S-", label: "S- (Sedang Bawah)" },
  { min: 33, max: 33, p: 20, code: "K",  label: "K (Kurang)" },
  { min: 29, max: 32, p: 15, code: "K",  label: "K (Kurang)" },
  { min: 26, max: 28, p: 10, code: "K",  label: "K (Kurang)" },
  { min: 24, max: 25, p: 5,  code: "KS", label: "KS (Kurang Sekali)" },
  { min: 0,  max: 23, p: 1,  code: "KS", label: "KS (Kurang Sekali)" }
];

function calculateC4(userAnswers) {
  let rawScore = 0;
  const totalQuestions = C4_QUESTIONS.length;

  C4_QUESTIONS.forEach((item, idx) => {
    const ans = userAnswers[idx] ? userAnswers[idx].toString().trim().toUpperCase() : "";
    if (ans === item.key) {
      rawScore += 1;
    }
  });

  const percentage = Math.round((rawScore / totalQuestions) * 100);
  const norm = C4_NORMA_TABLE.find(n => rawScore >= n.min && rawScore <= n.max) || {
    p: 1,
    code: "KS",
    label: "KS (Kurang Sekali)"
  };

  return {
    rawScore: rawScore,
    totalQuestions: totalQuestions,
    percentage: percentage,
    persentil: norm.p,
    category: `${norm.label} — P${norm.p}`
  };
}
