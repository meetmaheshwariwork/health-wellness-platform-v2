exports.calculateBMI = (req, res) => {
  const { height, weight } = req.body;
  if (!height || !weight) return res.status(400).json({ error: 'Height and weight are required' });
  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 24.9) category = 'Normal';
  else category = 'Overweight';
  res.json({ bmi, category });
};
