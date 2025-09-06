import { User } from "../models/User";

export const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const pass = process.env.ADMIN_PASS;

  if (!email || !pass) {
    console.log("⚠️ Skipping seedAdmin: ADMIN_EMAIL or ADMIN_PASS missing");
    return;
  }

  const existing = await User.findOne({ email });
  if (existing) {
    console.log("✔️ Admin already exists");
    return;
  }

  const admin = new User({
    name: "Admin",
    email,
    password: pass,
    role: "admin",
  });
  await admin.save();
  console.log("✅ Admin user created:", email);
};
