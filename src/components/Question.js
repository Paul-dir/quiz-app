import { motion } from "framer-motion";

function Question({ question, handleAnswer }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="question"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-4">{question.question}</h3>
      <div className="space-y-2">
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className="w-full bg-gray-100 hover:bg-blue-100 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors duration-200"
          >
            {option}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export default Question;