exports.handleUserData = (req, res) => {
  const { name, age, gender, height, weight } = req.body;
  if (!name || !age || !gender || !height || !weight) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  res.json({ message: 'User data received successfully', data: { name, age, gender, height, weight } });
};
