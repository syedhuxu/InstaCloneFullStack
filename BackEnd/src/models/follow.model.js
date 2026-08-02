const mongoose = require("mongoose");

const followSchema = new mongoose.Schema(
  {
    follower: {
      ref: "users",
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Follower Id is required"],
    },
    followee: {
      ref: "users",
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Following Id is required"],
    },
  },
  {
    timestamps: true,
  },
);

const followModel = mongoose.model("Follow", followSchema);

module.exports = followModel;
