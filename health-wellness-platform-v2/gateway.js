const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('frontend'));

const userService = require('./services/userService');
const bmiService = require('./services/bmiService');
const nutritionService = require('./services/nutritionService');
const workoutService = require('./services/workoutService');

app.post('/api/user', userService.handleUserData);
app.post('/api/bmi', bmiService.calculateBMI);
app.post('/api/nutrition', nutritionService.getNutritionAdvice);
app.post('/api/workout', workoutService.getWorkoutAdvice);

const DEFAULT_PORT = 8080;
const server = app.listen(process.env.PORT || DEFAULT_PORT, () => {
  console.log(`🚀 Server running on port ${server.address().port}`);
});
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`⚠️  Port ${DEFAULT_PORT} in use. Trying a new one...`);
    const tempServer = app.listen(0, () => {
      const newPort = tempServer.address().port;
      console.log(`✅ Switched to port ${newPort}`);
    });
  } else {
    console.error(err);
  }
});
