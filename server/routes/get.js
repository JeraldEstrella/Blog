import express, { Router } from 'express';
import { supabase } from '../lib/supabaseClient.js';

const getRoute = express.Router();

getRoute.get('/me', async function (req, res) {
  const token = req.cookies['sb-access-token'];

  if (!token) return res.status(401).json({ error: 'Not logged in' });

  const { data, error } = await supabase.auth.getUser(token);

  if (error) return res.status(400).json({ error: error.message });

  const user = data.user;

  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.user_metadata.full_name,
      avatarUrl: user.user_metadata.avatar_url,
    },
  });
});

export default getRoute;
