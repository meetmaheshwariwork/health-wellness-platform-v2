document.getElementById('healthForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    name: document.getElementById('name').value,
    age: document.getElementById('age').value,
    gender: document.getElementById('gender').value,
    height: document.getElementById('height').value,
    weight: document.getElementById('weight').value
  };
  const bmiRes = await fetch('/api/bmi', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  const bmiData = await bmiRes.json();
  const nutritionRes = await fetch('/api/nutrition', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ bmiCategory: bmiData.category })
  });
  const nutritionData = await nutritionRes.json();
  const workoutRes = await fetch('/api/workout', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ bmiCategory: bmiData.category })
  });
  const workoutData = await workoutRes.json();
  document.getElementById('result').innerHTML = `
    <h3>Hi ${data.name}!</h3>
    <p>Your BMI is <strong>${bmiData.bmi}</strong> (${bmiData.category})</p>
    <p><strong>Diet Recommendation:</strong> ${nutritionData.nutritionAdvice}</p>
    <p><strong>Workout Plan:</strong> ${workoutData.workoutAdvice.join(', ')}</p>
  `;
});
