require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding");

    await User.deleteMany({});

    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.create([
      {
        email: "admin@test.com",
        password: hashedPassword,
        role: "Admin",
      },
      {
        email: "premium@test.com",
        password: hashedPassword,
        role: "Premium_User",
      },
      {
        email: "free@test.com",
        password: hashedPassword,
        role: "Free_User",
      },
    ]);

    console.log("Users seeded successfully");
    await mongoose.disconnect();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedUsers();