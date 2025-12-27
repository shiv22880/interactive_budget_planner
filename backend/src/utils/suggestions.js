export const buildSuggestions = ({ totalExpenses, budgetAmount, categoryTotals }) => {
  const suggestions = [];
  if (budgetAmount && totalExpenses > budgetAmount) {
    suggestions.push("You have exceeded your budget. Reduce spending immediately.");
  } else if (budgetAmount && totalExpenses > budgetAmount * 0.9) {
    suggestions.push("You are nearing your budget limit. Cut discretionary spending.");
  } else {
    suggestions.push("Great job staying within budget. Consider saving more.");
  }

  Object.entries(categoryTotals || {}).forEach(([category, value]) => {
    if (value > (budgetAmount || 0) * 0.3 && budgetAmount) {
      suggestions.push(`High spending in ${category}. Try to reduce this category.`);
    }
  });

  suggestions.push("Aim to save at least 20% of your income each month.");
  suggestions.push("Track recurring subscriptions and cancel what you don't use.");
  return suggestions;
};

