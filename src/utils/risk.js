export const getRiskColor = (score) => {
  if (score < 40) return "danger";
  if (score < 70) return "warn";
  return "safe";
};
