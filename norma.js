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

  // Norma sementara (sesuaikan batas skor mentah dengan tabel norma HR kamu)
  let category = "Kurang";
  if (rawScore >= 52) {
    category = "Baik Sekali (Sangat Disarankan)";
  } else if (rawScore >= 41) {
    category = "Baik (Disarankan)";
  } else if (rawScore >= 30) {
    category = "Cukup (Dipertimbangkan)";
  }

  return {
    rawScore: rawScore,
    totalQuestions: totalQuestions,
    percentage: percentage,
    category: category
  };
}
