/**
 * Middleware requiring an authenticated session user.
 * Returns HTTP 401 JSON if no user is logged in.
 */
function requireLogin(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  return next();
}

/**
 * Middleware factory enforcing one or more allowed user roles.
 * Returns HTTP 401 if unauthenticated, or HTTP 403 if the user's role is not permitted.
 * @param {...string} roles - Permitted roles (e.g. 'admin', 'kabadiwala').
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.session || !req.session.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    if (!roles.includes(req.session.user.role)) {
      return res.status(403).json({ error: 'Forbidden: insufficient permissions' });
    }
    return next();
  };
}

module.exports = {
  requireLogin,
  requireRole,
};
