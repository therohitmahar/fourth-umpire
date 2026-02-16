import React, { createContext, useReducer, useEffect, useContext } from 'react';
import { INITIAL_MATCH_STATE, addBall, undoLastBall } from '../utils/scoringEngine';
import { saveMatchState, loadMatchState } from '../storage/storageAdapter';

const MatchContext = createContext();

const matchReducer = (state, action) => {
  let newState;
  switch (action.type) {
    case 'ADD_BALL':
      newState = addBall(state, action.payload);
      break;
    case 'UNDO_LAST_BALL':
      newState = undoLastBall(state);
      break;
    case 'RESET_MATCH':
      newState = { ...INITIAL_MATCH_STATE, targetOvers: action.payload?.targetOvers || 20 };
      break;
    case 'LOAD_MATCH':
      newState = action.payload;
      break;
    default:
      return state;
  }

  // Persist state on every change
  saveMatchState(newState);
  return newState;
};

export const MatchProvider = ({ children }) => {
  const [state, dispatch] = useReducer(matchReducer, INITIAL_MATCH_STATE);

  useEffect(() => {
    // Load saved state on mount
    const savedState = loadMatchState();
    if (savedState) {
      dispatch({ type: 'LOAD_MATCH', payload: savedState });
    }
  }, []);

  return (
    <MatchContext.Provider value={{ state, dispatch }}>
      {children}
    </MatchContext.Provider>
  );
};

export const useMatch = () => useContext(MatchContext);
