const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

async function followUserController(req, res) {
  const followerUsername = req.user.username;
  const followeeUsername = req.params.username;

  if (followeeUsername === followerUsername) {
    return res.status(400).json({
      message: "You cannot follow yourself",
    });
  }

  const isFolloweeExists = await userModel.findOne({
    username: followeeUsername,
  });

  if (!isFolloweeExists) {
    return res.status(404).json({
      message: "User you are trying to follow does not exist",
    });
  }

  const isAlreadyFollowing = await followModel.findOne({
    follower: followerUsername,
    followee: followeeUsername,
  });

  if (isAlreadyFollowing) {
    if (isAlreadyFollowing.status === "pending") {
      return res.status(200).json({
        message: `You have already sent a follow request to ${followeeUsername}`,
        follow: isAlreadyFollowing,
      });
    } else if (isAlreadyFollowing.status === "accepted") {
      return res.status(200).json({
        message: `You are already following ${followeeUsername}`,
        follow: isAlreadyFollowing,
      });
    } else if (isAlreadyFollowing.status === "rejected") {
      isAlreadyFollowing.status = "pending";
      await isAlreadyFollowing.save();
      return res.status(200).json({
        message: "Follow request sent.",
        follow: isAlreadyFollowing,
      });
    }
  }
  const followRecord = await followModel.create({
    follower: followerUsername,
    followee: followeeUsername,
  });

  res.status(201).json({
    message: "Follow request sent.",
    follow: followRecord,
  });
}

async function unfollowUserController(req, res) {
  const followerUsername = req.user.username;
  const followeeUsername = req.params.username;

  const isUserFollowing = await followModel.findOne({
    follower: followerUsername,
    followee: followeeUsername,
  });

  if (!isUserFollowing) {
    return res.status(200).json({
      message: `You are not following ${followeeUsername}`,
    });
  }

  await followModel.findByIdAndDelete(isUserFollowing._id);

  res.status(200).json({
    message: `You have unfollowed ${followeeUsername}`,
  });
}

const checkFollowRequestsController = async (req, res) => {
  const requests = await followModel
    .find({
      followee: req.user.username,
      status: "pending",
    })
    .select("follower createdAt -_id")
    .sort({ createdAt: -1 });

  if (requests.length === 0) {
    return res.status(200).json({
      message: "No follow requests",
      requests: [],
    });
  }

  return res.status(200).json({
    message: "Follow requests retrieved successfully",
    requests,
  });
};

const acceptFollowRequestController = async (req, res) => {
  const followRequest = await followModel.findOne({
    follower: req.params.username,
    followee: req.user.username,
  });

  if (!followRequest) {
    return res.status(404).json({
      message: "Follow request not found",
    });
  }

  if (followRequest.status === "accepted") {
    return res.status(200).json({
      message: "Follow request already accepted",
    });
  }
  if (followRequest.status === "rejected") {
    return res.status(409).json({
      message: "Follow request has been rejected",
    });
  }
  followRequest.status = "accepted";
  await followRequest.save();
  return res.status(200).json({
    message: "Follow request accepted",
    follow: {
      follower: followRequest.follower,
      followee: followRequest.followee,
      status: followRequest.status,
      updatedAt: followRequest.updatedAt,
    },
  });
};

const rejectFollowRequestController = async (req, res) => {
  const followRequest = await followModel.findOne({
    follower: req.params.username,
    followee: req.user.username,
  });

  if (!followRequest) {
    return res.status(404).json({
      message: "Follow request not found",
    });
  }

  if (followRequest.status === "rejected") {
    return res.status(409).json({
      message: "Follow request already rejected",
    });
  }

  if (followRequest.status === "accepted") {
    return res.status(409).json({
      message: "Accepted follow requests cannot be rejected.",
    });
  }

  followRequest.status = "rejected";
  await followRequest.save();

  return res.status(200).json({
    message: "Follow request rejected",
    follow: {
      follower: followRequest.follower,
      followee: followRequest.followee,
      status: followRequest.status,
      updatedAt: followRequest.updatedAt,
    },
  });
};

module.exports = {
  followUserController,
  unfollowUserController,
  checkFollowRequestsController,
  acceptFollowRequestController,
  rejectFollowRequestController,
};
