export const calculateRiasec = (answers, questions) => {
  const result = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

  questions.forEach((q) => {
    result[q.type] += answers[q.id] || 0;
  });

  return result;
};