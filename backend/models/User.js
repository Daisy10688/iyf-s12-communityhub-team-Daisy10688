
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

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
      enum: {
        values: ["", "Pregnant", "New Mother", "Parent"],
        message: "Motherhood status must be one of: Pregnant, New Mother, Parent",
      },
      default: "",
    },

    bio: {
      type: String,
      trim: true,
      maxlength: [200, "Bio must be 200 characters or fewer"],
      default: "",
    },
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
