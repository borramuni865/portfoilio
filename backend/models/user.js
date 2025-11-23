import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true, // removes extra spaces
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true, // ensures consistency
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6, // ensures strong password
    },
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

export default mongoose.model("User", userSchema);
