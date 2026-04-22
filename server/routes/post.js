import express from 'express';
import { supabase } from '../lib/supabaseClient.js';

const PostRoute = express.Router();

PostRoute.post('/upload-post', async (req, res) => {
  try {
    const { username, title, category, author, description, content } =
      req.body;
    const image = req?.file;

    if (!title || !category || !author || !description || !content) {
      res.status(400).json({ error: 'All fields required!' });
    }

    const { data, error } = await supabase.from('posts').insert([
      {
        username: username,
        title: title,
        category: category,
        author: author,
        description: description,
        content: content,
      },
    ]);

    console.log(error);

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ error: 'Server error: ' + error.message });
  }
});

export default PostRoute;
