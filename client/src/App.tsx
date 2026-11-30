import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, CircleHelp, RotateCcw, Sparkles, Trophy, XCircle } from "lucide-react";
import { fetchQuestions, submitQuiz } from "./api/quizApi";
import type { AnswerResult, QuizQuestion, QuizResult, SubmittedAnswer } from "./types";

type Screen = "welcome" | "quiz" | "result";

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuestions().then(setQuestions).catch(err => setError(err.message));
  }, []);

  const question = questions[current];
  const answeredCount = Object.keys(answers).length;
  const progress = questions.length ? (answeredCount / questions.length) * 100 : 0;

  function startQuiz() {
    setAnswers({});
    setCurrent(0);
    setResult(null);
    setError("");
    setScreen("quiz");
  }

  function chooseOption(index: number) {
    if (!question) return;
    setAnswers(previous => ({ ...previous, [question.id]: index }));
  }

  async function finishQuiz() {
    if (answeredCount !== questions.length) {
      setError("Please answer all questions before submitting.");
      return;
    }
    setLoading(true);
    setError("");
    const payload: SubmittedAnswer[] = questions.map(item => ({
      questionId: item.id,
      selectedOption: answers[item.id]
    }));
    try {
      const response = await submitQuiz(payload);
      setResult(response);
      setScreen("result");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit quiz.");
    } finally {
      setLoading(false);
    }
  }

  function answerFor(id: number): AnswerResult | undefined {
    return result?.answers.find(answer => answer.questionId === id);
  }

  return <div className="page">
    <header className="topbar">
      <a className="brand" href="#" onClick={e => { e.preventDefault(); setScreen("welcome"); }}><span className="brand-mark"><BookOpen size={19}/></span> quiz<span>master.</span></a>
      <div className="top-label"><span className="live-dot"/> QUICK KNOWLEDGE CHECK</div>
    </header>

    <main className="main">
      {screen === "welcome" && <section className="welcome-card">
        <div className="welcome-copy">
          <div className="eyebrow"><Sparkles size={14}/> LEARN SOMETHING NEW</div>
          <h1>Small quiz.<br/><span>Big brain energy.</span></h1>
          <p>Give your knowledge a quick workout. Five questions, a few minutes, and a little progress.</p>
          <div className="welcome-meta"><span><CircleHelp size={16}/> {questions.length || 5} questions</span><i/><span><Award size={16}/> Instant results</span></div>
          <button className="primary-btn" onClick={startQuiz} disabled={!questions.length}>Start the quiz <ArrowRight size={17}/></button>
          {error && <p className="error-text">{error}</p>}
        </div>
        <div className="hero-art"><div className="art-circle circle-back"/><div className="art-card"><div className="art-card-top"><span>YOUR QUIZ</span><Sparkles size={16}/></div><div className="art-question">Ready to<br/>challenge yourself?</div><div className="fake-option selected"><span>A</span> Let's do it! <CheckCircle2 size={15}/></div><div className="fake-option"><span>B</span> Maybe later</div><div className="art-progress"><i/></div><div className="art-card-foot">ONE QUESTION AT A TIME</div></div><div className="floating-star"><Sparkles size={22}/></div><div className="floating-badge"><Trophy size={18}/></div></div>
      </section>}

      {screen === "quiz" && question && <section className="quiz-card">
        <div className="quiz-header"><div><div className="eyebrow">KNOWLEDGE CHECK</div><h2>Let's test what you know</h2></div><div className="question-count">QUESTION <b>{current + 1}</b> / {questions.length}</div></div>
        <div className="progress-line"><span style={{ width: `${((current + 1) / questions.length) * 100}%` }}/></div>
        <div className="question-area"><div className="question-number">QUESTION {String(current + 1).padStart(2, "0")}</div><h1>{question.prompt}</h1><p className="choose-label">Choose the best answer</p>
          <div className="options">{question.options.map((option, index) => <button key={option} className={`option ${answers[question.id] === index ? "chosen" : ""}`} onClick={() => chooseOption(index)}><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span>{answers[question.id] === index && <CheckCircle2 className="option-check" size={18}/>}</button>)}</div>
        </div>
        <div className="quiz-footer"><button className="back-btn" onClick={() => setCurrent(value => Math.max(0, value - 1))} disabled={current === 0}><ArrowLeft size={16}/> Previous</button><div className="step-dots">{questions.map((item, index) => <button key={item.id} aria-label={`Go to question ${index + 1}`} className={`${index === current ? "current" : ""} ${answers[item.id] !== undefined ? "answered" : ""}`} onClick={() => setCurrent(index)}/>)}</div>{current < questions.length - 1 ? <button className="primary-btn" onClick={() => setCurrent(value => Math.min(questions.length - 1, value + 1))}>Next <ArrowRight size={16}/></button> : <button className="primary-btn" onClick={finishQuiz} disabled={loading || answeredCount !== questions.length}>{loading ? "Submitting..." : "Submit quiz"} <CheckCircle2 size={16}/></button>}</div>
        <div className="answered-note">{answeredCount} of {questions.length} answers selected <span>{Math.round(progress)}% complete</span></div>
        {error && <p className="error-text">{error}</p>}
      </section>}

      {screen === "result" && result && <section className="result-card">
        <div className="result-icon"><Trophy size={32}/></div><div className="eyebrow">QUIZ COMPLETED</div><h1>{result.percentage >= 80 ? "Brilliant work!" : result.percentage >= 50 ? "Nice effort!" : "Keep practicing!"}</h1><p className="result-subtitle">Every question is a chance to learn something new.</p>
        <div className="score-panel"><div className="score-ring"><div><b>{result.percentage}%</b><span>YOUR SCORE</span></div></div><div className="score-details"><div><b>{result.score} / {result.total}</b><span>Correct answers</span></div><div><b>{result.total - result.score}</b><span>To practice</span></div></div></div>
        <div className="review"><h2>Answer review</h2>{questions.map((item, index) => { const answer = answerFor(item.id); return <div className="review-item" key={item.id}><div className="review-title"><span>{index + 1}. {item.prompt}</span>{answer?.isCorrect ? <CheckCircle2 size={18} className="correct"/> : <XCircle size={18} className="incorrect"/>}</div><p className={answer?.isCorrect ? "correct-text" : "incorrect-text"}>Your answer: {item.options[answer?.selectedOption ?? 0]}</p>{!answer?.isCorrect && <p className="right-answer">Correct answer: {item.options[answer?.correctOption ?? 0]}</p>}<p className="explanation">{answer?.explanation}</p></div>; })}</div>
        <button className="primary-btn restart" onClick={startQuiz}><RotateCcw size={16}/> Try again</button>
      </section>}
      <footer className="footer">Made for curious minds <span>✳</span> QuizMaster</footer>
    </main>
  </div>;
}