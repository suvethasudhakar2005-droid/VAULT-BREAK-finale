const Team = require('../models/Team');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers['x-session-token'];
    if (!token) return res.status(401).json({ error: 'No session token provided' });

    const team = await Team.findOne({ sessionToken: token, isActive: true });
    if (!team) return res.status(401).json({ error: 'Invalid or expired session' });

    req.team = team;
    next();
  } catch (err) {
    res.status(500).json({ error: 'Auth error' });
  }
};

const adminMiddleware = (req, res, next) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_SECRET) {
    return res.status(403).json({ error: 'Admin access denied' });
  }
  next();
};

module.exports = { authMiddleware, adminMiddleware };
