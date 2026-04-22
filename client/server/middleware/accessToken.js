import supabase from '../supabase/supabase.js';

const authenticateToken = async (req, res, next) => {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({
      err: 'Access token required',
    });
  }

  try {
    const { data, error } = await supabase.supabase.auth.verifyJwt(token);

    if (error) {
      return res.status(401).json({
        err: 'Invalid token',
      });
    }

    next();
  } catch (err) {
    return res.status(500).json({
      err: 'Token verification failed',
    });
  }
};

export default authenticateToken;
