import express from 'express';
import { supabase } from '../lib/supabaseClient.js';

const PostRoute = express.Router();

PostRoute.post('/upload-post', async (req, res) => {
  try {
    const image = req?.file;
    const { title, category, description, content } = req.body;

    if (!title || !category || !description || !content) {
      return res.status(400).json({ error: 'All fields required!' });
    }

    const token = req.cookies['sb-access-token'];

    if (!token) {
      return res.status(401).json({ error: 'No auth token' });
    }

    const { data: user } = await supabase.auth.getUser(token);

    if (!user?.user?.id)
      return res.status(400).json({ error: 'Cannot find userId' });

    const { data, error } = await supabase.from('posts').insert([
      {
        title: title,
        author_id: user.user.id,
        category: category,
        description: description,
        content: content,
      },
    ]);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: 'Server error: ' + error.message });
  }
});

export default PostRoute;
