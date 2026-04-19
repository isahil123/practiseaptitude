import React, { createContext, useContext, useReducer } from "react";

const AppContext = createContext(null);

const initialState = {
  // Check if user is already saved in browser
  user: JSON.parse(localStorage.getItem("aptitude_user")) || null,
  sessions: [],
  currentSession: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "REGISTER_USER":
      localStorage.setItem("aptitude_user", JSON.stringify(action.payload));
      return { ...state, user: action.payload };
    case "LOGOUT":
      localStorage.removeItem("aptitude_user");
      return { ...state, user: null, sessions: [] };
    case "START_SESSION":
      return { ...state, currentSession: action.payload };
    case "SUBMIT_ANSWER": {
      const { questionIndex, selectedOption, timeTaken } = action.payload;
      const answers = [...(state.currentSession.answers || [])];
      answers[questionIndex] = { selectedOption, timeTaken };
      return { ...state, currentSession: { ...state.currentSession, answers } };
    }
    case "END_SESSION": {
      const session = {
        ...state.currentSession,
        endedAt: Date.now(),
        ...action.payload,
      };
      return {
        ...state,
        sessions: [...state.sessions, session],
        currentSession: null,
      };
    }
    case "CLEAR_SESSION":
      return { ...state, currentSession: null };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
