const express = require("express");
const router = express.Router();
const {
  askQuestion,
  getConversations,
  deleteConversation,
} = require("../controllers/chatController");

router.post("/chat", askQuestion);
router.get("/conversations", getConversations);
router.delete("/conversations/:id", deleteConversation);

module.exports = router;
