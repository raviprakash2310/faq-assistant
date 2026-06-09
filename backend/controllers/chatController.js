const fetch = require("node-fetch");
const Conversation = require("../models/Conversation");

const askQuestion = async (req, res) => {
  const { question } = req.body;
  if (!question || question.trim() === "") {
    return res.status(400).json({ error: "Question cannot be empty." });
  }
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "nex-agi/nex-n2-pro:free",
        messages: [{ role: "user", content: question.trim() }]
      })
    });

    const data = await response.json();
    console.log("OpenRouter response:", JSON.stringify(data));

    if (!data.choices || data.choices.length === 0) {
      return res.status(500).json({ error: data.error?.message || "No response from AI" });
    }

    const answer = data.choices[0].message.content;

    const conversation = new Conversation({
      question: question.trim(),
      answer,
      timestamp: new Date(),
    });
    await conversation.save();

    return res.status(200).json({
      id: conversation._id,
      question: conversation.question,
      answer,
      timestamp: conversation.timestamp,
    });
  } catch (err) {
    console.error("Error in askQuestion:", err.message);
    return res.status(500).json({ error: "Something went wrong." });
  }
};

const getConversations = async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    let query = {};
    if (search && search.trim() !== "") {
      query = {
        $or: [
          { question: { $regex: search.trim(), $options: "i" } },
          { answer: { $regex: search.trim(), $options: "i" } },
        ],
      };
    }
    const conversations = await Conversation.find(query)
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select("question answer timestamp _id");
    const total = await Conversation.countDocuments(query);
    return res.status(200).json({
      conversations,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (err) {
    return res.status(500).json({ error: "Could not fetch conversations." });
  }
};

const deleteConversation = async (req, res) => {
  try {
    const { id } = req.params;
    await Conversation.findByIdAndDelete(id);
    return res.status(200).json({ message: "Deleted successfully." });
  } catch (err) {
    return res.status(500).json({ error: "Could not delete conversation." });
  }
};

module.exports = { askQuestion, getConversations, deleteConversation };