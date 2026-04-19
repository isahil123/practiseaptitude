export function computeStats(sessions) {
  if (!sessions.length) return null;

  const categoryMap = {};
  let totalCorrect = 0,
    totalQ = 0;

  sessions.forEach((session) => {
    const { category, questions, answers } = session;
    if (!questions?.length) return;
    if (!categoryMap[category])
      categoryMap[category] = { correct: 0, total: 0, timeSum: 0 };

    questions.forEach((q, i) => {
      const ans = answers?.[i];
      if (!ans) return;
      categoryMap[category].total++;
      totalQ++;
      if (ans.selectedOption === q.answer) {
        categoryMap[category].correct++;
        totalCorrect++;
      }
      categoryMap[category].timeSum += ans.timeTaken ?? 0;
    });
  });

  const weaknesses = Object.entries(categoryMap)
    .map(([cat, data]) => ({
      category: cat,
      accuracy: data.total ? Math.round((data.correct / data.total) * 100) : 0,
      avgTime: data.total ? Math.round(data.timeSum / data.total) : 0,
      total: data.total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy);

  return {
    totalSessions: sessions.length,
    overallAccuracy: totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0,
    weaknesses,
  };
}
