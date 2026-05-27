const express = require('express');
const router = express.Router();

const Post = require('../models/Post');

router.get('/', async (req, res) => {
  try {
    const allPosts = await Post.find().sort({ createdAt: -1 });
    res.json(allPosts);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong while getting posts.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const singlePost = await Post.findById(req.params.id);
    
    if (!singlePost) {
      return res.status(404).json({ message: 'Post not found!' });
    }
    
    res.json(singlePost);
  } catch (error) {
    res.status(500).json({ message: 'Error getting this post.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const newPost = new Post({
      title: req.body.title,
      content: req.body.content,
      author: req.body.author,
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create post. Check your data.' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    
    if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found!' });
    }
    
    res.json(updatedPost);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update post.' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    
    if (!deletedPost) {
      return res.status(404).json({ message: 'Post not found!' });
    }
    
    res.json({ message: 'Post was successfully deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete post.' });
  }
});

module.exports = router;
