const User = require('../models/User');
const Post = require('../models/Post');

// Get user profile by username
const getProfile = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const followers = await User.countDocuments({ following: user._id });
    const pinCount = await Post.countDocuments({ author: user._id });

    res.json({
      _id: user._id,
      username: user.username,
      name: user.name || user.username,
      avatar: user.avatar || `https://i.pravatar.cc/150?u=${user.username}`,
      followers,
      following: user.following.length,
      pinCount,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Follow or unfollow a user (login required)
const toggleFollow = async (req, res) => {
  try {
    const targetUser = await User.findOne({ username: req.params.username });

    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (targetUser._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot follow yourself' });
    }

    const currentUser = await User.findById(req.user._id);
    const alreadyFollowing = currentUser.following.some(
      (id) => id.toString() === targetUser._id.toString(),
    );

    if (alreadyFollowing) {
      currentUser.following = currentUser.following.filter(
        (id) => id.toString() !== targetUser._id.toString(),
      );
    } else {
      currentUser.following.push(targetUser._id);
    }

    await currentUser.save();

    const followers = await User.countDocuments({ following: targetUser._id });

    res.json({
      message: alreadyFollowing ? 'Unfollowed user' : 'Followed user',
      isFollowing: !alreadyFollowing,
      followers,
      following: currentUser.following,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getProfile, toggleFollow };
