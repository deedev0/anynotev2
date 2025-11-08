function requireBody(req, res, next) {
  if (req.method === 'POST') {
    if (!req.body) {
      return res.status(400).json({ error: 'Request body is required' });
    }
  }
  next();
}

module.exports = requireBody;
