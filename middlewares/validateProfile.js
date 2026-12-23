const validateProfile = (req, res, next) => {
  const { name, email, title, biography, skills } = req.body;

  if (!name || !email || !title || !biography) {
    return res.status(400).json({
      status: 'error',
      message: 'Missing required fields: name, email, title, and biography are required.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      status: 'error',
      message: 'Invalid email format.'
    });
  }

  if (skills !== undefined && !Array.isArray(skills)) {
    return res.status(400).json({
      status: 'error',
      message: 'Field "skills" must be an array of strings.'
    });
  }

  next();
};

module.exports = validateProfile;