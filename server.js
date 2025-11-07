import express from "express";
import dotenv from "dotenv";
import { connectToMongo } from "./db.js";
import authRoutes from "./routes/auth.js";
import { requireAuth } from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();
app.use(express.json());

(async () => {
  try {
    await connectToMongo();

    app.use("/api/auth", authRoutes);

    app.get("/api/me", requireAuth, async (req, res) => {

      res.json({ message: "You are authenticated", user: req.user });
    });

    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
})();
