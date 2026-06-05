const router = require("express").Router();
const { protect } = require("../middleware/authMiddleware");
const { restrictTo } = require("../middleware/roleMiddleware");

router.get("/free-model", protect, (req, res) => {
  res.json({ message: "Free AI model accessed successfully" });
});

router.post("/premium-model", protect, restrictTo("Premium_User", "Admin"), (req, res) => {
  res.json({ message: "Premium AI model accessed successfully" });
});

router.delete("/purge-cache", protect, restrictTo("Admin"), (req, res) => {
  res.json({ message: "Cache purged successfully" });
});

module.exports = router;