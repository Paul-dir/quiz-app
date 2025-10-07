function StartScreen({ startQuiz, setCategory, setDifficulty }) {
  const categories = [
    { id: "", name: "Any Category" },
    { id: 9, name: "General Knowledge" },
    { id: 10, name: "Books" },
    { id: 11, name: "Film" },
    { id: 17, name: "Science & Nature" },
    // Add more from OpenTDB API categories
  ];

  const difficulties = ["", "easy", "medium", "hard"];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Welcome to the Quiz App</h1>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Select Category:</label>
        <select
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-2 border rounded-lg"
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Select Difficulty:</label>
        <select
          onChange={(e) => setDifficulty(e.target.value)}
          className="w-full p-2 border rounded-lg"
        >
          {difficulties.map((diff) => (
            <option key={diff} value={diff}>{diff || "Any Difficulty"}</option>
          ))}
        </select>
      </div>
      <button
        onClick={startQuiz}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
      >
        Start Quiz
      </button>
    </div>
  );
}

export default StartScreen;