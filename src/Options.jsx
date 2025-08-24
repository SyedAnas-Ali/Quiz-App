import { useMemo } from "react";

const Options = ({
  inCorrectAnswer,
  correctAnswer,
  onAnswer,
  questionIndex,
}) => {
  const shuffledOptions = useMemo(() => {
    const allOptions = [...inCorrectAnswer, correctAnswer];
    return allOptions.sort(() => Math.random() - 0.5);
  }, [inCorrectAnswer, correctAnswer]);

  return (
    <div className="options-container">
      {shuffledOptions.map((answer, index) => (
        <div className="option" key={index}>
          <input
            type="radio"
            name={`option-${questionIndex}`}
            value={answer}
            onChange={() => onAnswer(answer)}
          />
          <label dangerouslySetInnerHTML={{ __html: answer }} />
        </div>
      ))}
    </div>
  );
};

export default Options;
