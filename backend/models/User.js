const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const {
  STAGES, LEGACY_STATUSES, FEEDING_METHODS, AGE_RANGES, INTERESTS, SUPPORT_PREFERENCES,
} = require('../utils/profileOptions');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [50, "Name must be 50 characters or fewer"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
    },

    motherhoodStatus: {
      type: String,
      enum: { values: ['', ...LEGACY_STATUSES], message: 'Invalid motherhood status' },
      default: '',
    },
    stage: {
      type: String,
      enum: { values: ['', ...STAGES], message: 'Invalid motherhood stage' },
      default: '',
    },
    stageDetails: {
      dueDate: Date,
      firstPregnancy: Boolean,
      babyBirthDate: Date,
      feedingMethod: { type: String, enum: ['', ...FEEDING_METHODS], default: '' },
      breastfeedingDuration: { type: String, trim: true, maxlength: 50 },
      weaningAgo: { type: String, trim: true, maxlength: 50 },
      childrenCount: { type: Number, min: 0, max: 20 },
      childrenAgeRanges: [{ type: String, enum: AGE_RANGES }],
      supportAreas: [{ type: String, enum: INTERESTS }],
    },
    interests: [{ type: String, enum: INTERESTS }],
    supportPreferences: [{ type: String, enum: SUPPORT_PREFERENCES }],
    bio: { type: String, trim: true, maxlength: [200, 'Bio must be 200 characters or fewer'], default: '' },
    displayName: { type: String, trim: true, maxlength: 40, default: '' },
    city: { type: String, trim: true, maxlength: 60, default: '' },
    country: { type: String, trim: true, maxlength: 60, default: '' },
    language: { type: String, trim: true, maxlength: 30, default: '' },
    avatar: { type: String, trim: true, maxlength: 300, default: '' },
    privacy: {
      showBio: { type: Boolean, default: true },
      showLocation: { type: Boolean, default: false },
      showJourney: { type: Boolean, default: true },
      showActivity: { type: Boolean, default: true },
    },
    onboardingComplete: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

// Hash the password before saving a new user
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare a login password with the stored hash
userSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);