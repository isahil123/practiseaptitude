import { useApp } from "../context/AppContext.jsx";
import { companies } from "../data/companies.js";
import { questions } from "../data/questions.js";

export function useSession() {
  const { state, dispatch } = useApp();

  function startSession(companyId, category) {
    const pool = questions[companyId]?.[category] ?? [];
    dispatch({
      type: "START_SESSION",
      payload: {
        companyId,
        category,
        company: companies.find((c) => c.id === companyId),
        questions: pool,
        answers: [],
        startedAt: Date.now(),
      },
    });
  }

  function submitAnswer(questionIndex, selectedOption, timeTaken) {
    dispatch({
      type: "SUBMIT_ANSWER",
      payload: { questionIndex, selectedOption, timeTaken },
    });
  }

  function endSession(score) {
    dispatch({ type: "END_SESSION", payload: { score } });
  }

  return {
    session: state.currentSession,
    sessions: state.sessions,
    startSession,
    submitAnswer,
    endSession,
  };
}
