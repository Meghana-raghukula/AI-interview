import { useEffect, useState } from "react";
import API from "../api";
import { useParams } from "react-router-dom";

export default function Interview() {
  const { role } = useParams();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);

  // ✅ Fetch questions
  useEffect(() => {
    API.get(`/interview/questions/${role}`)
      .then(res => setQuestions(res.data));
  }, [role]);

  // ✅ TIMER (auto next)
  useEffect(() => {
  if (questions.length === 0) return;

  setTimeLeft(30);

  const timer = setInterval(() => {
    setTimeLeft(prev => {
      if (prev <= 1) {
        clearInterval(timer);

        // ✅ SAFE NEXT QUESTION
        setCurrent(prevIndex => {
          if (prevIndex === questions.length - 1) {
            window.location.href = "/results";
            return prevIndex;
          }
          return prevIndex + 1;
        });

        setAnswer("");
        setResult(null);

        return 0;
      }
      return prev - 1;
    });
  }, 1000);

  return () => clearInterval(timer);
}, [current, questions]);

  // ✅ AI VOICE
  const speakQuestion = (text) => {
    if (!text) return;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    window.speechSynthesis.cancel(); // stop previous
    window.speechSynthesis.speak(speech);
  };

  // ✅ Speak when question changes
  useEffect(() => {
    if (questions[current]) {
      speakQuestion(questions[current]);
    }
  }, [current, questions]);

  // ✅ Submit
  const handleSubmit = async () => {
    if (!questions[current]) return;

    const res = await API.post("/interview/evaluate", {
      question: questions[current],
      answer
    });

    setResult(res.data);

    await API.post("/interview/save", {
      userId: localStorage.getItem("userId"),
      question: questions[current],
      answer,
      feedback: res.data.feedback,
      score: res.data.score
    });
  };

  // ✅ Next Question
  const nextQuestion = () => {
  if (current === questions.length - 1) {
    window.location.href = "/results"; // go to graph
  } else {
    setCurrent(prev => prev + 1);
    setAnswer("");
    setResult(null);
  }
};

  return (
    <div className="container">
      <div className="card">

        {/* ✅ Progress Bar */}
        <div style={{ marginBottom: "15px" }}>
          <p>{current + 1} / {questions.length}</p>

          <div style={{
            height: "8px",
            background: "#444",
            borderRadius: "10px"
          }}>
            <div style={{
              width: `${((current + 1) / questions.length) * 100}%`,
              height: "100%",
              background: "#6c63ff",
              borderRadius: "10px",
              transition: "0.4s"
            }}></div>
          </div>
        </div>

        {/* ✅ Timer */}
        <p>⏱ Time Left: {timeLeft}s</p>

        {/* ✅ Question */}
        <h3>{questions[current]}</h3>

        {/* ✅ Voice Button */}
        <button onClick={() => speakQuestion(questions[current])}>
          🔊 Hear Question
        </button>

        {/* ✅ Answer */}
        <textarea
          rows="5"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />

        <button onClick={handleSubmit}>Submit</button>

        {/* ✅ Result */}
        {result && (
          <div className="card" style={{ marginTop: "20px" }}>
            <h3>Score: {result.score}/10</h3>

            <p><b>Feedback:</b> {result.feedback}</p>
            <p><b>Strengths:</b> {result.strengths}</p>
            <p><b>Improvements:</b> {result.improvements}</p>

            {current < questions.length - 1 && (
              <button onClick={nextQuestion}>
                Next Question →
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}