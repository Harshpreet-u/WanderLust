const mongoose = require("mongoose");
const initData = require("./data.js"); // data.js exports as: module.exports = { data: sampleListings }
const Listing = require("../models/listing.js"); // listing model

const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

// Connect to DB
main()
  .then(() => {
    console.log("✅ Connected to DB");
  })
  .catch((err) => {
    console.log("❌ DB Connection Error:", err);
  });

async function main() {
  await mongoose.connect(mongo_url);
}

// Seed DB
const initDB = async () => {
  try {
    await Listing.deleteMany({});
    console.log("🗑️  Existing listings deleted");
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "68740eda1b34c7c4b992014e" }));
    await Listing.insertMany(initData.data);
    console.log("🌱 New listings inserted successfully");
  } catch (err) {
    console.error("❌ Error while seeding DB:", err);
  } finally {
    mongoose.connection.close();
    console.log("🔌 DB connection closed");
  }
};

initDB();
