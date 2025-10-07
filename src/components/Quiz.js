import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

// Inside Quiz.jsx
<div className="w-16 h-16 mx-auto mb-4">
  <CircularProgressbar
    value={(currentQuestion / totalQuestions) * 100}
    text={`${currentQuestion}/${totalQuestions}`}
  />
</div>