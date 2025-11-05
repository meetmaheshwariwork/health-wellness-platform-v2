exports.getWorkoutAdvice = (req, res) => {
  const { bmiCategory } = req.body;
  let workouts = [];
  if (bmiCategory === 'Underweight') workouts = ['Light strength training', 'Yoga for flexibility', 'Brisk walking'];
  else if (bmiCategory === 'Normal') workouts = ['Cardio 3x/week', 'Strength training 2x/week', 'Stretching'];
  else workouts = ['Daily walking', 'Cycling', 'Low-impact cardio'];
  res.json({ workoutAdvice: workouts });
};
