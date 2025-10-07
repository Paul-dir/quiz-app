function Results({ score, questions, userAnswers, restartQuiz }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Quiz Completed!</h2>
      <p className="text-lg mb-4">
        Your Score: <span className="font-semibold">{score}/{questions.length}</span>
      </p>
      <h3 className="text-xl font-semibold mb-2">Review:</h3>
      <div className="space-y-4">
        {userAnswers.map((answer, index) => (
          <div key={index} className="border-b pb-2">
            <p className="text-gray-700">
              <span className="font-medium">Q: {questions[answer.questionId].question}</span>
              <br />
              Your Answer: <span className={answer.isCorrect ? "text-green-600" : "text-red-600"}>{answer.answer}</span> ({answer.isCorrect ? "Correct" : "Incorrect"})
              <br />
              Correct Answer: <span className="text-green-600">{questions[answer.questionId].correctAnswer}</span>
            </p>
          </div>
        ))}
      </div>
      <button
        onClick={restartQuiz}
        className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
      >
        Restart Quiz
      </button>
    </div>
  );
}

export default Results;