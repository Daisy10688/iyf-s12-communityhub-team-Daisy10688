const User = require("../models/User");

// Only these fields are ever sent to the client (never the password)
const formatProfile = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  motherhoodStatus: user.motherhoodStatus || "",
  bio: user.bio || "",
  createdAt: user.createdAt,
});

// GET /api/profile - the logged-in user's profile
const getProfile = async (req, res, next) => {
  try {
    // protect has already loaded the user from the token
    res.status(200).json({ success: true, data: formatProfile(req.user) });
  } catch (error) {
    next(error);
  }
};

// PUT /api/profile - update your own name, motherhood status and bio
const updateProfile = async (req, res, next) => {
  try {
    const { name, motherhoodStatus, bio } = req.body || {};

    // The user must send at least one thing to change
    if (name === undefined && motherhoodStatus === undefined && bio === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide name, motherhoodStatus or bio to update",
      });
    }

    // Anything sent must be text
    const sentValues = [name, motherhoodStatus, bio].filter((value) => value !== undefined);
    if (sentValues.some((value) => typeof value !== "string")) {
      return res.status(400).json({
        success: false,
        message: "Profile fields must be provided as text",
      });
    }

    const user = await User.findById(req.user._id);

    // Email and password are never changed here, so we only copy these three
    if (name !== undefined) user.name = name;
    if (motherhoodStatus !== undefined) user.motherhoodStatus = motherhoodStatus;
    if (bio !== undefined) user.bio = bio;

    await user.save(); // runs the model's rules (required, lengths, allowed status)

    res.status(200).json({ success: true, data: formatProfile(user) });
  } catch (error) {
    if (error.name === "ValidationError") {
      const message = Object.values(error.errors)
        .map((problem) => problem.message)
        .join(", ");
      return res.status(400).json({ success: false, message });
    }
    next(error);
  }
};

module.exports = { getProfile, updateProfile };