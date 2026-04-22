import express from 'express';
import { supabase } from '../lib/supabaseClient.js';

const auth = express.Router();

auth.post('/store-token', async function (req, res) {
  try {
    const { refresh_token, access_token } = req.body;

    res.cookie('sb-refresh-token', refresh_token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    res.cookie('sb-access-token', access_token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

auth.get('/token', async function (req, res) {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken)
      return res.status(401).json({ error: 'No refresh token' });

    const {
      data: { session },
      error,
    } = supabase.auth.getSession();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    const accessToken = session?.access_token;
    const user = session?.user;

    return res.json({
      access_token: accessToken,
      user: user,
    });
  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
});

export default auth;
