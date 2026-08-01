const postModel = require("../models/post.model");
const imageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const imagekit = new imageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const createPostController = async (req, res) => {
  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
  });

  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Token Not Found, Unauthorized Access",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(403).json({
      message: "Invalid Token",
    });
  }

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: decoded.id,
  });

  res.status(201).json({
    message: "Post Created",
    post,
  });
};

const getPostController = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(404).json({
      message: "token not found ",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(403).json({
      message: "Invalid Token",
    });
  }

  const userId = decoded.id;

  const posts = await postModel.find({
    user: userId,
  });

  if (!posts) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }

  return res.status(200).json({
    message: "Posts fetched successfully",
    posts,
  });
};

const getPostDetailsController = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(404).json({
      message: "token not found ",
    });
  }

  let decoded = null;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(403).json({
      message: "Invalid Token",
    });
  }

  const userId = decoded.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }

  const isUserValid = post.user.toString() === userId;

  if (!isUserValid) {
    return res.status(403).json({
      message: "Invalid User",
    });
  }

  return res.status(200).json({
    message: "Post Details are here >>",
    post,
  });
};

module.exports = {
  createPostController,
  getPostController,
  getPostDetailsController,
};
