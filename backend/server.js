import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());


// -----------------------------
// ✅ MongoDB Connection
// -----------------------------
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/userdb", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


// -----------------------------
// ✅ User Schema & Model
// -----------------------------
const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);


// -----------------------------
// ✅ Routes: Users
// -----------------------------

// Register User
app.post("/users", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        error: "username, email, and password are required",
      });
    }

    const existing = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (existing) {
      return res
        .status(409)
        .json({ error: "Username or email already exists" });
    }

    const newUser = new User({ username, email, password });
    await newUser.save();

    const userSafe = newUser.toObject();
    delete userSafe.password;

    res.status(201).json({
      message: "👤 User registered successfully",
      user: userSafe,
    });
  } catch (err) {
    console.error("❌ Error creating user:", err);
    res.status(400).json({ error: err.message });
  }
});


// Login User
app.post("/login", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if ((!username && !email) || !password) {
      return res.status(400).json({
        error: "Provide either username or email and password",
      });
    }

    const user = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (!user || user.password !== password) {
      return res.status(401).json({
        error: "Invalid username/email or password",
      });
    }

    const userSafe = user.toObject();
    delete userSafe.password;

    res.status(200).json({
      message: "✅ Login successful",
      user: userSafe,
    });
  } catch (err) {
    console.error("❌ Error logging in:", err);
    res.status(500).json({ error: err.message });
  }
});


// Get All Users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (err) {
    console.error("❌ Error fetching users:", err);
    res.status(500).json({ error: err.message });
  }
});


// Delete User
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    const userSafe = deletedUser.toObject();
    delete userSafe.password;

    res.status(200).json({
      message: "👤 User deleted successfully",
      user: userSafe,
    });
  } catch (err) {
    console.error("❌ Error deleting user:", err);
    res.status(500).json({ error: err.message });
  }
});


// Update User (PATCH)
app.patch("/users/:id", async (req, res) => {
  try {
    const updates = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "👤 User updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("❌ Error updating user:", err);
    res.status(500).json({ error: err.message });
  }
});


// Replace User (PUT)
app.put("/users/:id", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        error: "username, email, and password are required",
      });
    }

    const replacedUser = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, password },
      { new: true, overwrite: true }
    ).select("-password");

    if (!replacedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "👤 User replaced successfully",
      user: replacedUser,
    });
  } catch (err) {
    console.error("❌ Error replacing user:", err);
    res.status(500).json({ error: err.message });
  }
});


// -----------------------------
// ✅ Start Server
// -----------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
