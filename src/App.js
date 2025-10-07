import { useState, useEffect } from "react";
import axios from "axios";
import Quiz from "./components/Quiz";
import Results from "./components/Results";
import StartScreen from "./components/StartScreen";

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");

  useEffect(() => {
    if (quizStarted) {
      setLoading(true);
      axios
        .get(`https://opentdb.com/api.php?amount=10&type=multiple${category ? `&category=${category}` : ""}${difficulty ? `&difficulty=${difficulty}` : ""}`)
        .then((response) => {
          const formattedQuestions = response.data.results.map((q, index) => ({
            id: index + 1,
            question: q.question.replace(/&quot;/g, '"').replace(/&#039;/g, "'"),
            options: [...q.incorrect_answers, q.correct_answer]
              .map((opt) => opt.replace(/&quot;/g, '"').replace(/&#039;/g, "'"))
              .sort(() => Math.random() - 0.5),
            correctAnswer: q.correct_answer.replace(/&quot;/g, '"').replace(/&#039;/g, "'"),
          }));
          setQuestions(formattedQuestions);
          setLoading(false);
        })
        .catch((err) => {
          setError("Failed to fetch questions. Please try again.");
          setLoading(false);
        });
    }
  }, [quizStarted, category, difficulty]);

  const handleAnswer = (selectedAnswer) => {
    const isCorrect = selectedAnswer === questions[currentQuestion].correctAnswer;
    if (isCorrect) setScore(score + 1);
    setUserAnswers([...userAnswers, { questionId: currentQuestion, answer: selectedAnswer || "Skipped", isCorrect }]);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const restartQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setUserAnswers([]);
    setQuestions([]);
    setCategory("");
    setDifficulty("");
  };

  if (loading) return <div className="flex justify-center items-center h-screen text-2xl text-white">Loading...</div>;
  if (error) return <div className="flex justify-center items-center h-screen text-2xl text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      {!quizStarted ? (
        <StartScreen startQuiz={() => setQuizStarted(true)} setCategory={setCategory} setDifficulty={setDifficulty} />
      ) : showResults ? (
        <Results score={score} questions={questions} userAnswers={userAnswers} restartQuiz={restartQuiz} />
      ) : (
        <Quiz
          question={questions[currentQuestion]}
          handleAnswer={handleAnswer}
          currentQuestion={currentQuestion + 1}
          totalQuestions={questions.length}
        />
      )}
    </div>
  );
}

export default App;