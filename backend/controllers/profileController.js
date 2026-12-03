const User = require('../models/User');
const {
  LEGACY_STATUSES,
} = require('../utils/profileOptions');

// Fields that users are allowed to update directly.
const PROFILE_FIELDS = [
  'name',
  'displayName',
  'email',
  'motherhoodStatus',
  'stage',
  'interests',
  'supportPreferences',
  'bio',
  'city',
  'country',
  'language',
  'avatar',
];

const STAGE_DETAIL_FIELDS = [
  'dueDate',
  'firstPregnancy',
  'babyBirthDate',
  'feedingMethod',
  'breastfeedingDuration',
  'weaningAgo',
  'childrenCount',
  'childrenAgeRanges',
  'supportAreas',
];

const PRIVACY_FIELDS = [
  'showBio',
  'showLocation',
  'showJourney',
  'showActivity',
];

// Calculate completion using nine profile sections.
const calculateCompletion = (user) => {
  const checks = [
    Boolean(user.name),
    Boolean(user.stage || user.motherhoodStatus),
    Boolean(user.bio),
    Boolean(user.city),
    Boolean(user.country),
    Boolean(user.language),
    Array.isArray(user.interests) && user.interests.length > 0,
    Array.isArray(user.supportPreferences) && user.supportPreferences.length > 0,
    Boolean(user.avatar),
  ];

  const completed = checks.filter(Boolean).length;

  return Math.round((completed / checks.length) * 100);
};

// Return a consistent profile response.
const formatProfile = (user) => {
  const completionPercentage = calculateCompletion(user);

  return {
    _id: user._id,
    name: user.name,
    displayName: user.displayName,
    email: user.email,
    motherhoodStatus: user.motherhoodStatus,
    stage: user.stage,
    stageDetails: user.stageDetails,
    interests: user.interests,
    supportPreferences: user.supportPreferences,
    bio: user.bio,
    city: user.city,
    country: user.country,
    language: user.language,
    avatar: user.avatar,
    privacy: user.privacy,
    onboardingComplete: completionPercentage === 100,
    completionPercentage,
    createdAt: user.createdAt,
  };
};

// GET /api/users/me
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.status(200).json(formatProfile(user));
  } catch (error) {
    console.error('Get profile error:', error);

    return res.status(500).json({
      message: 'Server error while fetching profile',
    });
  }
};

// PATCH /api/users/me
exports.updateMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    const body = req.body;

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        message: 'Request body must be a valid object',
      });
    }

    // Reject fields that are not part of the profile update API.
    const allowedFields = [
      ...PROFILE_FIELDS,
      'stageDetails',
      'privacy',
    ];

    const unsupportedFields = Object.keys(body).filter(
      (field) => !allowedFields.includes(field)
    );

    if (unsupportedFields.length > 0) {
      return res.status(400).json({
        message: `Unsupported profile field(s): ${unsupportedFields.join(', ')}`,
      });
    }

    // Update ordinary profile fields.
    for (const field of PROFILE_FIELDS) {
      if (!Object.prototype.hasOwnProperty.call(body, field)) {
        continue;
      }

      let value = body[field];

      if (field === 'name' || field === 'displayName') {
        if (typeof value !== 'string' || !value.trim()) {
          return res.status(400).json({
            message: `${field} cannot be empty`,
          });
        }

        value = value.trim();
      }

      if (field === 'email') {
        if (typeof value !== 'string' || !/^\S+@\S+\.\S+$/.test(value.trim())) {
          return res.status(400).json({
            message: 'Invalid email address',
          });
        }

        value = value.trim().toLowerCase();

        const existingUser = await User.findOne({
          email: value,
          _id: { $ne: user._id },
        });

        if (existingUser) {
          return res.status(409).json({
            message: 'Email is already in use',
          });
        }
      }

      if (field === 'motherhoodStatus') {
        if (typeof value !== 'string' || !LEGACY_STATUSES.includes(value)) {
          return res.status(400).json({
            message: 'Invalid motherhood status',
          });
        }
      }

      user.set(field, value);
    }

    // Merge stageDetails instead of replacing the entire object.
    if (body.stageDetails !== undefined) {
      if (
        !body.stageDetails ||
        typeof body.stageDetails !== 'object' ||
        Array.isArray(body.stageDetails)
      ) {
        return res.status(400).json({
          message: 'stageDetails must be an object',
        });
      }

      const unsupportedDetails = Object.keys(body.stageDetails).filter(
        (field) => !STAGE_DETAIL_FIELDS.includes(field)
      );

      if (unsupportedDetails.length > 0) {
        return res.status(400).json({
          message: `Unsupported stageDetails field(s): ${unsupportedDetails.join(', ')}`,
        });
      }

      for (const [field, value] of Object.entries(body.stageDetails)) {
        user.set(`stageDetails.${field}`, value);
      }
    }

    // Merge privacy settings instead of replacing the entire object.
    if (body.privacy !== undefined) {
      if (
        !body.privacy ||
        typeof body.privacy !== 'object' ||
        Array.isArray(body.privacy)
      ) {
        return res.status(400).json({
          message: 'privacy must be an object',
        });
      }

      const unsupportedPrivacy = Object.keys(body.privacy).filter(
        (field) => !PRIVACY_FIELDS.includes(field)
      );

      if (unsupportedPrivacy.length > 0) {
        return res.status(400).json({
          message: `Unsupported privacy setting(s): ${unsupportedPrivacy.join(', ')}`,
        });
      }

      for (const [field, value] of Object.entries(body.privacy)) {
        user.set(`privacy.${field}`, value);
      }
    }

    const completionPercentage = calculateCompletion(user);
    user.onboardingComplete = completionPercentage === 100;

    await user.save();

    return res.status(200).json(formatProfile(user));
  } catch (error) {
    console.error('Update profile error:', error);

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        message: error.message,
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Email is already in use',
      });
    }

    return res.status(500).json({
      message: 'Server error while updating profile',
    });
  }
};