const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username already exists"],
    required: [true, "username is required"],
  },
  email: {
    type: String,
    unique: [true, "Email Already Exists"],
    required: [true, "Email is Required"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    select: false,
  },
  bio: {
    type: String,
  },
  profileImage: {
    type: String,
    default:
      "https://res.cloudinary.com/dxjv0gq3k/image/upload/v1690911681/instaclone/default-profile-image_ow7y6r.png",
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
