import React, { useMemo, useState } from "react";

export default function MathPractice() {
    const [numberToPractice, setNumberToPractice] = useState(8);
    const [numberOfOperations, setNumberOfOperations] = useState(10);
    const [typeOfOperation, setTypeOfOperation] = useState("addition");
    const [refreshKey, setRefreshKey] = useState(0);

    const generateNewQuestions = () => {
        setAnswers({});
        setRefreshKey((prev) => prev + 1);
    };

    // Generate operations
    const operations = useMemo(() => {
        return Array.from({ length: numberOfOperations }, (_, index) => {
            const randomNumber = Math.floor(Math.random() * 9) + 1;

            let correctAnswer;
            let symbol;

            switch (typeOfOperation) {
                case "addition":
                    correctAnswer = numberToPractice + randomNumber;
                    symbol = "+";
                    break;

                case "subtraction":
                    correctAnswer = numberToPractice - randomNumber;
                    symbol = "-";
                    break;

                case "multiplication":
                    correctAnswer = numberToPractice * randomNumber;
                    symbol = "×";
                    break;
                case "division":
                    correctAnswer = numberToPractice / randomNumber;
                    symbol = "÷";
                    break;

                default:
                    correctAnswer = 0;
                    symbol = "?";
            }

            return {
                id: index,
                left: numberToPractice,
                right: randomNumber,
                symbol,
                correctAnswer,
            };
        });
    }, [numberToPractice, numberOfOperations, typeOfOperation, refreshKey]);

    const [answers, setAnswers] = useState({});
    const clearAnswers = () => {
        setAnswers({});
    };

    const handleChange = (id, value) => {
        setAnswers((prev) => ({
            ...prev,
            [id]: value,
        }));
    };

    return (
        <div
            style={{
                maxWidth: "500px",
                margin: "40px auto",
                padding: "20px",
                fontFamily: "Arial",
            }}
        >
            <h1>Math Practice</h1>

            {/* Controls */}
            <div style={{ marginBottom: "20px" }}>
                <div style={{ marginBottom: "10px" }}>
                    <label>Number to practice: </label>
                    <input
                        type="number"
                        value={numberToPractice}
                        onChange={(e) => setNumberToPractice(Number(e.target.value))}
                    />
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <label>Number of operations: </label>
                    <input
                        type="number"
                        value={numberOfOperations}
                        onChange={(e) => setNumberOfOperations(Number(e.target.value))}
                    />
                </div>

                <div>
                    <label>Operation: </label>
                    <select
                        value={typeOfOperation}
                        onChange={(e) => setTypeOfOperation(e.target.value)}
                    >
                        <option value="addition">Addition</option>
                        <option value="subtraction">Subtraction</option>
                        <option value="multiplication">Multiplication</option>
                        <option value="division">Division</option>
                    </select>
                </div>
            </div>

            {/* Operations */}
            <div>
                {operations.map((operation) => {
                    const userAnswer = answers[operation.id];

                    const isCorrect =
                        Number(userAnswer) === operation.correctAnswer;

                    return (
                        <div
                            key={operation.id}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                marginBottom: "12px",
                            }}
                        >
                            <span style={{ width: "120px" }}>
                                {operation.left} {operation.symbol}{" "}
                                {operation.right} =
                            </span>

                            <input
                                type="number"
                                value={userAnswer || ""}
                                onChange={(e) =>
                                    handleChange(operation.id, e.target.value)
                                }
                            />

                            {userAnswer !== undefined && userAnswer !== "" && (
                                <span
                                    style={{
                                        color: isCorrect ? "green" : "red",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {isCorrect ? "Correct" : "Wrong"}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button
                    onClick={clearAnswers}
                    style={{
                        padding: "8px 12px",
                        cursor: "pointer",
                    }}
                >
                    Clear Answers
                </button>

                <button
                    onClick={generateNewQuestions}
                    style={{
                        padding: "8px 12px",
                        cursor: "pointer",
                    }}
                >
                    New Questions
                </button>
            </div>
        </div>
    );
}