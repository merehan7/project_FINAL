const mongoose = require('mongoose');
const Post = require('../models/Post');

exports.createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const newPost = {
      title,
      content,
      authorId: req.user._id   // ✅ تعديل هنا
    };
    if (req.file) {
      newPost.image = `/uploads/posts/${req.file.filename}`;
    }
    const post = await Post.create(newPost);
    res.status(201).json({ status: 'success', data: { post } });
  } catch (err) { next(err); }
};

exports.getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate('authorId', 'name email role');
    res.json({ status: 'success', results: posts.length, data: { posts } });
  } catch (err) { next(err); }
};

exports.getPostById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid post id' });
    const post = await Post.findById(id).populate('authorId', 'name email role');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json({ status: 'success', data: { post } });
  } catch (err) { next(err); }
};

exports.updatePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid post id' });
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // ✅ تعديل هنا
    const isOwner = String(post.authorId) === String(req.user._id);

    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only author or admin can update this post' });
    }

    if (req.body.title) post.title = req.body.title;
    if (req.body.content) post.content = req.body.content;
    if (req.file) post.image = `/uploads/posts/${req.file.filename}`;
    await post.save();

    res.json({ status: 'success', data: { post } });
  } catch (err) { next(err); }
};

exports.deletePost = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid post id' });
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // ✅ تعديل هنا
    const isOwner = String(post.authorId) === String(req.user._id);

    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only author or admin can delete this post' });
    }

    await post.deleteOne();
    res.status(204).json({ status: 'success', data: null });
  } catch (err) { next(err); }
};
