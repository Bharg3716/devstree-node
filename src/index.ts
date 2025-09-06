// import express from "express";
// import cors from "cors";
// import "express-async-errors";
// import dotenv from "dotenv";

// import { connectDB } from "./config/db";
// import { seedAdmin } from "./utils/seedAdmin";

// import authRoutes from "./routes/auth";
// import adminRoutes from "./routes/admin";
// import clientRoutes from "./routes/client";
// import recruiterRoutes from "./routes/recruiter";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // routes
// app.use("/api/auth", authRoutes);
// app.use("/api/admin", adminRoutes);
// app.use("/api/client", clientRoutes);
// app.use("/api/recruiter", recruiterRoutes);

// // global error handler
// app.use((err: any, req: any, res: any, next: any) => {
//   console.error(err);
//   res.status(500).json({ message: "Server error", details: err.message });
// });

// const PORT = process.env.PORT || 5000;

// connectDB()
//   .then(async () => {
//     await seedAdmin();
//     app.listen(PORT, () =>
//       console.log(`Server running on http://localhost:${PORT}`)
//     );
//   })
//   .catch((err) => {
//     console.error("Failed to connect DB", err);
//     process.exit(1);
//   });

// export default app;

import express from "express";
import cors from "cors";
import "express-async-errors";
import dotenv from "dotenv";
import morgan from "morgan";

import { connectDB } from "./config/db";
import { seedAdmin } from "./utils/seedAdmin";

import authRoutes from "./routes/auth";
import adminRoutes from "./routes/admin";
import clientRoutes from "./routes/client";
import recruiterRoutes from "./routes/recruiter";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Morgan middleware for logging requests
app.use(morgan("dev"));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/client", clientRoutes);
app.use("/api/recruiter", recruiterRoutes);

// global error handler
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err);
  res.status(500).json({ message: "Server error", details: err.message });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(async () => {
    await seedAdmin();
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("Failed to connect DB", err);
    process.exit(1);
  });

export default app;
