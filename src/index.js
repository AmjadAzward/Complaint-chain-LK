import 'dotenv/config';
import { db } from './config/firebase.js';
import { supabase } from './config/supabaseClient.js';
import { existsSync } from 'node:fs';

import express from 'express';
import cors from 'cors';

import citizenRoutes from './routes/citizen.js';
import complaintRoutes from "./routes/complaint.js";
import yoloRoutes from "./routes/yolo.js";
import commentRoutes from "./routes/commentRoutes.js";
import aiRoutes from "./routes/ai.js";

import authorityRoutes from "./routes/authorityRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

const ready = Boolean(db && supabase && process.env.JWT_SECRET);
app.get("/api/health", (req, res) => res.json({ ready }));
app.use("/api", (req, res, next) => {
  if (!ready) return res.status(503).json({ message: "Account and complaint services are offline." });
  if (req.path.startsWith("/yolo") && (process.env.VERCEL || !existsSync("runs/classify/demo_classifier/weights/best.pt"))) {
    return res.status(503).json({ message: "Image classification is offline." });
  }
  next();
});

app.use("/api/citizen", citizenRoutes);
app.use("/api/complaints", complaintRoutes); // so `/api/complaints/submit` works
app.use("/api/yolo", yoloRoutes);  // <-- prefix for YOLO routes
app.use("/api/comments", commentRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/authorities", authorityRoutes);

app.get("/", (req, res) => {
  res.send("Complaint ChainLK Backend is Running ✅");
});

const PORT = process.env.PORT || 5050;
export default app;
if (!process.env.VERCEL) app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

