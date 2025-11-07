import express from "express";
import { getDb } from "../db.js";
import { hashPassword, comparePassword, signToken } from "../auth.js";
import { ObjectId } from "mongodb";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { username, email, password, firstName = "", lastName = "" } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: "username, email and password required" });
    }

    const db = getDb();
    const users = db.collection("users");

    const existing = await users.findOne({ $or: [{ email }, { username }] });
    if (existing) return res.status(409).json({ error: "User already exists" });

    const hashed = await hashPassword(password);
    const now = new Date();
    const newUser = {
      username,
      email,
      password: hashed,
      role: "user",
      firstName,
      lastName,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      lastLogin: null
    };

    const result = await users.insertOne(newUser);
    return res.status(201).json({ message: "User created", userId: result.insertedId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "email and password required" });

    const db = getDb();
    const users = db.collection("users");

    const user = await users.findOne({ email });
    if (!user) return res.status(401).json({ error: "Invalid email or password" });

    if (!user.isActive) return res.status(403).json({ error: "Account is deactivated" });

    const ok = await comparePassword(password, user.password);
    if (!ok) return res.status(401).json({ error: "Invalid email or password" });


    await users.updateOne({ _id: user._id }, { $set: { lastLogin: new Date(), updatedAt: new Date() } });

    const token = signToken({ userId: String(user._id), email: user.email, role: user.role });

    const { password: _, ...userSafe } = user;
    return res.json({ user: userSafe, token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

export default router;
