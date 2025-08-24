import { useState } from "react";
import Options from "./Options";

function App() {
  const [mcqs, setMcqs] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResultButton, setShowResultButton] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const fetchMcqs = async () => {
    try {
      const response = await fetch(
        "https://opentdb.com/api.php?amount=5&category=9&difficulty=easy&type=multiple"
      );
      const mcqsData = await response.json();
      setMcqs(mcqsData.results);
      setQuizStarted(true);
      setScore(0);
      setCurrentQuestionIndex(0);
      setShowResult(false);
      setShowResultButton(false);
      setAnswered(false);
    } catch (error) {
      console.error("Error fetching MCQs:", error);
    }
  };

  const handleAnswer = (selectedAnswer) => {
    if (answered) return;
    const currentQuestion = mcqs[currentQuestionIndex];
    if (selectedAnswer === currentQuestion.correct_answer) {
      setScore((prev) => prev + 10);
    }
    setAnswered(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < mcqs.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setAnswered(false);
    } else {
      setQuizStarted(false);
      setShowResultButton(true);
    }
  };

  const passingScore = mcqs.length * 10 * 0.7; // 70% required

  return (
    <>
      <h1>Quiz App</h1>

      {!quizStarted && !showResultButton && (
        <button onClick={fetchMcqs}>Start Quiz</button>
      )}

      {quizStarted && mcqs.length > 0 && (
        <div>
          <h2>
            Question {currentQuestionIndex + 1}:{" "}
            <span
              dangerouslySetInnerHTML={{
                __html: mcqs[currentQuestionIndex].question,
              }}
            />
          </h2>

          <Options
            key={currentQuestionIndex}
            inCorrectAnswer={mcqs[currentQuestionIndex].incorrect_answers}
            correctAnswer={mcqs[currentQuestionIndex].correct_answer}
            onAnswer={handleAnswer}
            questionIndex={currentQuestionIndex}
          />

          <button onClick={nextQuestion}>Next</button>
        </div>
      )}

      {showResultButton && (
        <div>
          <img
            src="https://wallpapers-clan.com/wp-content/uploads/2022/08/meme-gif-pfp-18.gif"
            alt="Quiz Ended"
          />
          <br />
          <button
            onClick={() => {
              setShowResult(true);
              setShowResultButton(false);
            }}
          >
            Show Result
          </button>
          <button onClick={fetchMcqs}>Retry Quiz</button>
        </div>
      )}

      {showResult && (
        <div>
          {score >= passingScore ? (
            <div className="result-pass">
              <h2>✅ You Passed!</h2>
              <h3>🎯 Your Score: {score}</h3>
              <img
                src="https://gifdb.com/images/high/happy-steve-carell-187f3vn0ul880c3q.gif"
                alt="Happy"
              />
            </div>
          ) : (
            <div className="result-fail">
              <h2>❌ You Failed</h2>
              <h3>💔 Your Score: {score}</h3>
              <img
                src="https://media.tenor.com/G_6Rpef99_IAAAAM/crying-sad-shayari-life.gif"
                alt="Sad"
              />
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default App;
