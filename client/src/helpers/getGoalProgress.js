/**
 * Progreso de la meta: lo ahorrado con acciones sobre lo que hay que reducir.
 * La huella del test no se modifica.
 */
export const getGoalProgressInfo = (goal) => {
  const totalKg = Math.max(0, (goal?.baselineValue ?? 0) - (goal?.targetValue ?? 0));
  const savedKg = goal?.savedKg ?? 0;

  let end = goal?.endDate ? new Date(goal.endDate) : null;
  if (!end && goal?.startDate) {
    end = new Date(goal.startDate);
    end.setFullYear(end.getFullYear() + 1);
  }

  return {
    totalKg,
    savedKg,
    progressPercentage: totalKg ? Math.min(100, Math.round((savedKg / totalKg) * 100)) : 0,
    remaining: Math.max(0, totalKg - savedKg),
    goalAchieved: totalKg > 0 && savedKg >= totalKg,
    daysRemaining: end ? Math.max(0, Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24))) : 0
  };
};
