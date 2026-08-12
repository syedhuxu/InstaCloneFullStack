const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

// async function followUserController(req, res) {
//   const followerId = req.user._id;
//   const followeeUsername = req.params.username;

//   if (followeeUsername === followerUsername) {
//     return res.status(400).json({
//       message: "You cannot follow yourself",
//     });
//   }

//   const isFolloweeExists = await userModel.findOne({
//     username: followeeUsername,
//   });

//   if (!isFolloweeExists) {
//     return res.status(404).json({
//       message: "User you are trying to follow does not exist",
//     });
//   }

//   const isAlreadyFollowing = await followModel.findOne({
//     follower: followerUsername,
//     followee: followeeUsername,
//   });

//   if (isAlreadyFollowing) {
//     if (isAlreadyFollowing.status === "pending") {
//       return res.status(200).json({
//         message: `You have already sent a follow request to ${followeeUsername}`,
//         follow: isAlreadyFollowing,
//       });
//     } else if (isAlreadyFollowing.status === "accepted") {
//       return res.status(200).json({
//         message: `You are already following ${followeeUsername}`,
//         follow: isAlreadyFollowing,
//       });
//     } else if (isAlreadyFollowing.status === "rejected") {
//       isAlreadyFollowing.status = "pending";
//       await isAlreadyFollowing.save();
//       return res.status(200).json({
//         message: "Follow request sent.",
//         follow: isAlreadyFollowing,
//       });
//     }
//   }
//   const followRecord = await followModel.create({
//     follower: followerUsername,
//     followee: followeeUsername,
//   });

//   res.status(201).json({
//     message: "Follow request sent.",
//     follow: followRecord,
//   });
// }

async function followUserController(req, res) {
  const followerId = req.user.id;
  const followerUsername = req.user.username;
  const followeeUsername = req.params.username;

  // Prevent following yourself
  if (followeeUsername === followerUsername) {
    return res.status(400).json({
      message: "You cannot follow yourself",
    });
  }

  // Find the user being followed
  const followee = await userModel.findOne({
    username: followeeUsername,
  });

  if (!followee) {
    return res.status(404).json({
      message: "User you are trying to follow does not exist",
    });
  }

  // Check existing relationship
  const isAlreadyFollowing = await followModel.findOne({
    follower: followerId,
    followee: followee._id,
  });

  if (isAlreadyFollowing) {
    if (isAlreadyFollowing.status === "pending") {
      return res.status(200).json({
        message: `You have already sent a follow request to ${followeeUsername}`,
        follow: isAlreadyFollowing,
      });
    }

    if (isAlreadyFollowing.status === "accepted") {
      return res.status(200).json({
        message: `You are already following ${followeeUsername}`,
        follow: isAlreadyFollowing,
      });
    }

    if (isAlreadyFollowing.status === "rejected") {
      isAlreadyFollowing.status = "pending";

      await isAlreadyFollowing.save();

      return res.status(200).json({
        message: "Follow request sent.",
        follow: isAlreadyFollowing,
      });
    }
  }

  // Create new follow request
  const followRecord = await followModel.create({
    follower: followerId,
    followee: followee._id,
    status: "pending",
  });

  return res.status(201).json({
    message: "Follow request sent.",
    follow: followRecord,
  });
}

// async function unfollowUserController(req, res) {
//   const followerUsername = req.user.username;
//   const followeeUsername = req.params.username;

//   const isUserFollowing = await followModel.findOne({
//     follower: followerUsername,
//     followee: followeeUsername,
//   });

//   if (!isUserFollowing) {
//     return res.status(200).json({
//       message: `You are not following ${followeeUsername}`,
//     });
//   }

//   await followModel.findByIdAndDelete(isUserFollowing._id);

//   res.status(200).json({
//     message: `You have unfollowed ${followeeUsername}`,
//   });
// }

async function unfollowUserController(req, res) {
  const followerId = req.user.id;
  const followeeUsername = req.params.username;

  const followee = await userModel.findOne({
    username: followeeUsername,
  });

  if (!followee) {
    return res.status(404).json({
      message: "User you are trying to unfollow does not exist",
    });
  }

  const isUserFollowing = await followModel.findOne({
    follower: followerId,
    followee: followee._id,
    status: "accepted",
  });

  if (!isUserFollowing) {
    return res.status(200).json({
      message: `You are not following ${followeeUsername}`,
    });
  }

  await followModel.findByIdAndDelete(isUserFollowing._id);

  return res.status(200).json({
    message: `You have unfollowed ${followeeUsername}`,
  });
}

// const checkFollowRequestsController = async (req, res) => {
//   const requests = await followModel
//     .find({
//       followee: req.user.username,
//       status: "pending",
//     })
//     .select("follower createdAt -_id")
//     .sort({ createdAt: -1 });

//   if (requests.length === 0) {
//     return res.status(200).json({
//       message: "No follow requests",
//       requests: [],
//     });
//   }

//   return res.status(200).json({
//     message: "Follow requests retrieved successfully",
//     requests,
//   });
// };

const checkFollowRequestsController = async (req, res) => {
  const requests = await followModel
    .find({
      followee: req.user.id,
      status: "pending",
    })
    .populate("follower", "username email profileImage")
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

// const acceptFollowRequestController = async (req, res) => {
//   const followRequest = await followModel.findOne({
//     follower: req.params.username,
//     followee: req.user.username,
//   });

//   if (!followRequest) {
//     return res.status(404).json({
//       message: "Follow request not found",
//     });
//   }

//   if (followRequest.status === "accepted") {
//     return res.status(200).json({
//       message: "Follow request already accepted",
//     });
//   }
//   if (followRequest.status === "rejected") {
//     return res.status(409).json({
//       message: "Follow request has been rejected",
//     });
//   }
//   followRequest.status = "accepted";
//   await followRequest.save();
//   return res.status(200).json({
//     message: "Follow request accepted",
//     follow: {
//       follower: followRequest.follower,
//       followee: followRequest.followee,
//       status: followRequest.status,
//       updatedAt: followRequest.updatedAt,
//     },
//   });
// };

const acceptFollowRequestController = async (req, res) => {
  const followerUsername = req.params.username;
  const followeeId = req.user.id;

  const follower = await userModel.findOne({
    username: followerUsername,
  });

  if (!follower) {
    return res.status(404).json({
      message: "Follower user not found",
    });
  }

  const followRequest = await followModel.findOne({
    follower: follower._id,
    followee: followeeId,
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

// const rejectFollowRequestController = async (req, res) => {
//   const followRequest = await followModel.findOne({
//     follower: req.params.username,
//     followee: req.user.username,
//   });

//   if (!followRequest) {
//     return res.status(404).json({
//       message: "Follow request not found",
//     });
//   }

//   if (followRequest.status === "rejected") {
//     return res.status(409).json({
//       message: "Follow request already rejected",
//     });
//   }

//   if (followRequest.status === "accepted") {
//     return res.status(409).json({
//       message: "Accepted follow requests cannot be rejected.",
//     });
//   }

//   followRequest.status = "rejected";
//   await followRequest.save();

//   return res.status(200).json({
//     message: "Follow request rejected",
//     follow: {
//       follower: followRequest.follower,
//       followee: followRequest.followee,
//       status: followRequest.status,
//       updatedAt: followRequest.updatedAt,
//     },
//   });
// };

const rejectFollowRequestController = async (req, res) => {
  const followerUsername = req.params.username;
  const followeeId = req.user.id;

  const follower = await userModel.findOne({
    username: followerUsername,
  });

  if (!follower) {
    return res.status(404).json({
      message: "Follower user not found",
    });
  }

  const followRequest = await followModel.findOne({
    follower: follower._id,
    followee: followeeId,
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

const getAllFollowers = async (req, res) => {
  const followers = await followModel
    .find({
      followee: req.user.id,
      status: "accepted",
    })
    .populate("follower", "username email profileImage");

  return res.status(200).json({
    followers,
  });
};

module.exports = {
  followUserController,
  unfollowUserController,
  checkFollowRequestsController,
  acceptFollowRequestController,
  rejectFollowRequestController,
  getAllFollowers,
};
