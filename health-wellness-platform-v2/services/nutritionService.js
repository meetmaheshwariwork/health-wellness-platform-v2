exports.getNutritionAdvice = (req, res) => {
  const { bmiCategory } = req.body;
  let advice = '';
  if (bmiCategory === 'Underweight') advice = 'Increase protein and calorie intake. Eat nuts, dairy, and whole grains.';
  else if (bmiCategory === 'Normal') advice = 'Maintain a balanced diet with vegetables, fruits, lean protein, and whole grains.';
  else advice = 'Reduce sugar and refined carbs. Include more vegetables and lean protein.';
  res.json({ nutritionAdvice: advice });
};
