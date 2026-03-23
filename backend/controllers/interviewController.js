const axios = require("axios");
const Result = require("../models/Result");

// ✅ ALL ROLES WITH 10 QUESTIONS EACH
const questions = {
  frontend: [
    "What is React?",
    "What is Virtual DOM?",
    "What is JSX?",
    "What is state?",
    "What are props?",
    "What is useEffect?",
    "What is useState?",
    "What is component lifecycle?",
    "What is SPA?",
    "What is key in React?"
  ],

  mern: [
    "What is MongoDB?",
    "What is Express?",
    "What is React?",
    "What is Node.js?",
    "What is REST API?",
    "What is JWT?",
    "What is middleware?",
    "What is CRUD?",
    "What is MVC?",
    "What is API routing?"
  ],

  backend: [
    "What is backend development?",
    "What is server?",
    "What is API?",
    "What is database?",
    "What is authentication?",
    "What is authorization?",
    "What is REST?",
    "What is middleware?",
    "What is caching?",
    "What is scalability?"
  ],

  fullstack: [
    "What is full stack development?",
    "Difference between frontend and backend?",
    "What is REST API?",
    "What is database?",
    "What is deployment?",
    "What is Git?",
    "What is MVC?",
    "What is authentication?",
    "What is API integration?",
    "What is debugging?"
  ],

  react: [
    "What is React?",
    "What is JSX?",
    "What is state?",
    "What is props?",
    "What is useEffect?",
    "What is useState?",
    "What is component?",
    "What is routing?",
    "What is Redux?",
    "What is hook?"
  ],

  node: [
    "What is Node.js?",
    "What is event loop?",
    "What is Express?",
    "What is middleware?",
    "What is API?",
    "What is async/await?",
    "What is callback?",
    "What is npm?",
    "What is module?",
    "What is server?"
  ],

  javascript: [
    "What is JavaScript?",
    "What is closure?",
    "What is hoisting?",
    "What is promise?",
    "What is async/await?",
    "What is event loop?",
    "What is DOM?",
    "What is arrow function?",
    "What is destructuring?",
    "What is spread operator?"
  ],

  python: [
    "What is Python?",
    "What are Python features?",
    "What is list?",
    "What is tuple?",
    "What is dictionary?",
    "What is function?",
    "What is class?",
    "What is OOP?",
    "What is inheritance?",
    "What is module?"
  ],

  "data-analyst": [
    "What is data analysis?",
    "What is Excel?",
    "What is SQL?",
    "What is data cleaning?",
    "What is visualization?",
    "What is Power BI?",
    "What is Python in data?",
    "What is statistics?",
    "What is dashboard?",
    "What is ETL?"
  ],

  "ai-engineer": [
    "What is AI?",
    "What is machine learning?",
    "What is deep learning?",
    "What is neural network?",
    "What is NLP?",
    "What is training data?",
    "What is model?",
    "What is overfitting?",
    "What is supervised learning?",
    "What is unsupervised learning?"
  ]
};

// ✅ Get Questions
exports.getQuestions = (req, res) => {
  return res.json(questions[req.params.role] || []);
};

// ✅ Evaluate Answer (CLEAN JSON)
exports.evaluateAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;

    const prompt = `
Act as a strict technical interviewer.

Question: ${question}
Answer: ${answer}

Return ONLY JSON:
{
  "score": number,
  "feedback": "short feedback",
  "strengths": "what is good",
  "improvements": "what to improve"
}
`;

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent",
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        }
      }
    );

    let text = response.data.candidates[0].content.parts[0].text;

    // ✅ CLEAN MARKDOWN JSON
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = {
        score: 5,
        feedback: text,
        strengths: "N/A",
        improvements: "N/A"
      };
    }

    return res.json(parsed);

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ✅ Save Result
exports.saveResult = async (req, res) => {
  const { userId, question, answer, feedback, score } = req.body;

  const newResult = new Result({
    userId,
    question,
    answer,
    feedback,
    score
  });

  await newResult.save();
  return res.json({ message: "Saved" });
};

// ✅ Get Results
exports.getResults = async (req, res) => {
  const results = await Result.find({ userId: req.params.userId });
  return res.json(results);
};