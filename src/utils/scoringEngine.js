/**
 * scoringEngine.js
 * 
 * Pure JavaScript functions to handle cricket scoring logic.
 * Designed to be reusable in React Native.
 */

export const INITIAL_MATCH_STATE = {
  totalRuns: 0,
  wickets: 0,
  oversBowled: 0,
  ballsBowledInCurrentOver: 0,
  currentOver: [], // Array of ball objects
  history: [], // Array of completed overs (arrays of balls)
  targetOvers: 20, // Default, can be set
  extraRuns: {
    wides: 0,
    noBalls: 0,
    byes: 0,
    legByes: 0,
  },
};

export const BALL_TYPES = {
  LEGAL: 'legal',
  WIDE: 'wide',
  NO_BALL: 'no_ball',
  WICKET: 'wicket',
};

/**
 * Calculates metrics from a list of balls (an over or full match history).
 */
export const calculateScore = (history, currentOver) => {
  let runs = 0;
  let wickets = 0;
  let legalBalls = 0;

  const allBalls = [...history.flat(), ...currentOver];

  allBalls.forEach(ball => {
    runs += ball.runs;
    if (ball.isExtra || ball.extraRuns > 0) runs += ball.extraRuns || 0; // Robust check
    if (ball.isWicket) wickets += 1;
    if (ball.isLegal) legalBalls += 1;
  });

  const overs = Math.floor(legalBalls / 6);
  const balls = legalBalls % 6;

  return { runs, wickets, overs, balls };
};

/**
 * Adds a ball to the match state.
 * @param {Object} state Current match state
 * @param {Object} ballEvent Details of the ball (runs, type, etc.)
 */
export const addBall = (state, ballEvent) => {
  const { runs = 0, type = BALL_TYPES.LEGAL, isWicket = false } = ballEvent;

  let extraRuns = 0;
  let isLegal = true;

  if (type === BALL_TYPES.WIDE || type === BALL_TYPES.NO_BALL) {
    isLegal = false;
    extraRuns = 1; // Standard 1 run for wide/nb
  } else {
    // For legal balls, runs are just runs
    // But wait, my logic below adds `runs` + `extraRuns`. 
    // If I set `extraRuns = 1`, and `runs` is the runs scored on that ball...
    // The previous logic was: `runs += ball.runs; if (ball.isExtra) runs += ball.extraRuns || 0;`
    // So if Wide + 1 run: runs=1, extraRuns should be 1. Total = 2.
    // My previous code: `extraRuns = 1`. `runs` comes from ballEvent.runs.
    // If input is Wide + 1, I expect ballEvent.runs to be 1.
    // So 1 (runs) + 1 (extra) = 2.
    // The test failed saying Expected 2, Received 1.
    // This implies `ball.runs` was 0 or `ball.extraRuns` was 0.

    // Let's look at `addBall` again.
    // `const { runs = 0, type = BALL_TYPES.LEGAL, isWicket = false } = ballEvent;`
    // `if (type === BALL_TYPES.WIDE ... ) extraRuns = 1;`
    // `const newBall = { ... runs, extraRuns ... }`
    // `calculateScore` does: `runs += ball.runs; if (ball.isExtra) runs += ball.extraRuns;`

    // Wait, let's look at the test case: `addBall(..., { runs: 1, type: BALL_TYPES.WIDE })`
    // Here `runs` = 1. `extraRuns` = 1.
    // Total should be 2.
    // Why did it return 1? 
    // Ah, `isExtra` property on the ball?
    // In `addBall`, I set `isLegal`. I did NOT set `isExtra`.
    // In `calculateScore`, I check `if (ball.isExtra)`.

    // For legal balls, extras are 0.
    extraRuns = 0;
  }

  const isExtra = !isLegal; // Wides and No Balls are extras

  const newBall = {
    id: Date.now(),
    runs,
    type,
    isWicket,
    isLegal,
    isExtra, // Added this property
    extraRuns,
    timestamp: new Date().toISOString()
  };

  // Logic for over completion
  const updatedCurrentOver = [...state.currentOver, newBall];
  let updatedHistory = [...state.history];

  // Calculate legal balls in current over
  const legalBallsInOver = updatedCurrentOver.filter(b => b.isLegal).length;

  let newState = {
    ...state,
    currentOver: updatedCurrentOver,
    history: updatedHistory,
  };

  // Check if over is complete (6 legal balls)
  if (legalBallsInOver >= 6) {
    newState.history = [...updatedHistory, updatedCurrentOver];
    newState.currentOver = [];
  }

  // Recalculate totals
  const stats = calculateScore(newState.history, newState.currentOver);

  return {
    ...newState,
    totalRuns: stats.runs,
    wickets: stats.wickets,
    oversBowled: stats.overs,
    ballsBowledInCurrentOver: stats.balls,
  };
};

/**
 * Undoes the last ball recorded.
 * @param {Object} state 
 */
export const undoLastBall = (state) => {
  if (state.currentOver.length === 0 && state.history.length === 0) {
    return state; // Nothing to undo
  }

  let updatedCurrentOver = [...state.currentOver];
  let updatedHistory = [...state.history];

  if (updatedCurrentOver.length > 0) {
    updatedCurrentOver.pop();
  } else {
    // Revert to previous over if current over is empty
    const lastOver = updatedHistory.pop();
    updatedCurrentOver = lastOver;
    updatedCurrentOver.pop(); // Remove the last ball of that over
  }

  let newState = {
    ...state,
    currentOver: updatedCurrentOver,
    history: updatedHistory
  };

  const stats = calculateScore(newState.history, newState.currentOver);

  return {
    ...newState,
    totalRuns: stats.runs,
    wickets: stats.wickets,
    oversBowled: stats.overs,
    ballsBowledInCurrentOver: stats.balls,
  };
};
