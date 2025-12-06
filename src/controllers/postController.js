const Post = require("../models/postModel");

function badRequest(message) {
  const err = new Error(message);
  err.statusCode = 400;
  return err;
}

function notFound(message) {
  const err = new Error(message);
  err.statusCode = 404;
  return err;
}

exports.getAllPosts = async (req, res, next) => {
  try {
    const posts = await Post.getAll();
    res.json(posts);
  } catch (e) {
    next(e);
  }
};

exports.getPostById = async (req, res, next) => {
  try {
    const post = await Post.getById(Number(req.params.id));
    if (!post) throw notFound("Post not found.");
    res.json(post);
  } catch (e) {
    next(e);
  }
};

exports.createPost = async (req, res, next) => {
  try {
    const { title, description, author } = req.body;

    if (!title?.trim() || !description?.trim() || !author?.trim()) {
      throw badRequest("Title, description and author are required.");
    }

    const created = await Post.create({
      title: title.trim(),
      description: description.trim(),
      author: author.trim()
    });

    res.status(201).json(created);
  } catch (e) {
    next(e);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const { title, description, author } = req.body;

    if (!title?.trim() || !description?.trim() || !author?.trim()) {
      throw badRequest("Title, description and author are required.");
    }

    const updated = await Post.update(Number(req.params.id), {
      title: title.trim(),
      description: description.trim(),
      author: author.trim()
    });

    if (!updated) throw notFound("Post not found.");
    res.json(updated);
  } catch (e) {
    next(e);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const rowCount = await Post.remove(Number(req.params.id));
    if (!rowCount) throw notFound("Post not found.");
    res.status(204).send();
  } catch (e) {
    next(e);
  }
};
