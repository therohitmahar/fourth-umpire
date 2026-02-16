import { v4 as uuidv4 } from 'uuid';

// Constants
export const BALL_OUTCOMES = {
  DOT: '0',
  ONE: '1',
  TWO: '2',
  THREE: '3',
  FOUR: '4',
  SIX: '6',
  WICKET: 'W',
  WIDE: 'WD',
  NO_BALL: 'NB',
};

/**
 * Creates a new match state
 * @param {number} totalOvers 
 * @param {string} battingTeam 
 * @param {string} bowlingTeam 
 */
export const createMatch = (totalOvers = 5, battingTeam = 'Team A', bowlingTeam = 'Team B') => {
  return {
    id: uuidv4(),
    totalOvers: parseInt(totalOvers),
    teams: {
      batting: battingTeam,
      bowling: bowlingTeam,
    },
    innings: 1,
    score: {
      runs: 0,
      wickets: 0,
      overs: 0,
      balls: 0, // balls in current over (0-5)
    },
    currentOver: [], // Array of balls
    history: [], // Array of completed overs
    striker: 'Player 1',
    nonStriker: 'Player 2',
    bowler: 'Bowler 1',
    isMatchComplete: false,
    winner: null,
  };
};

/**
 * Validates if the ball counts towards the over limit (Valid ball vs Extra)
 * @param {string} outcome 
 */
export const isValidBall = (outcome) => {
  return ![BALL_OUTCOMES.WIDE, BALL_OUTCOMES.NO_BALL].includes(outcome);
};

/**
 * Calculates runs scored from the outcome
 * @param {string} outcome 
 */
export const getRunsFromOutcome = (outcome) => {
  switch (outcome) {
    case BALL_OUTCOMES.ONE: return 1;
    case BALL_OUTCOMES.TWO: return 2;
    case BALL_OUTCOMES.THREE: return 3;
    case BALL_OUTCOMES.FOUR: return 4;
    case BALL_OUTCOMES.SIX: return 6;
    case BALL_OUTCOMES.WIDE: return 1; // Standard 1 run for wide
    case BALL_OUTCOMES.NO_BALL: return 1; // Standard 1 run for NB
    default: return 0;
  }
};

/**
 * Processes a ball being bowled
 * @param {object} matchState Current match state
 * @param {string} outcome One of BALL_OUTCOMES
 * @param {object} extras Optional details (extra runs on NB/Wide etc - for future)
 */
export const bowlBall = (matchState, outcome) => {
  if (matchState.isMatchComplete) return matchState;

  const newState = JSON.parse(JSON.stringify(matchState)); // Deep copy simple state

  const runs = getRunsFromOutcome(outcome);
  const isWicket = outcome === BALL_OUTCOMES.WICKET;
  const isWide = outcome === BALL_OUTCOMES.WIDE;
  const isNoBall = outcome === BALL_OUTCOMES.NO_BALL;
  const validBall = isValidBall(outcome);

  // Create Ball Object
  const newBall = {
    id: uuidv4(),
    outcome,
    runs,
    isWicket,
    isWide,
    isNoBall,
    isValid: validBall,
    timestamp: Date.now(),
    overNumber: newState.score.overs + 1,
    ballNumberInOver: newState.score.balls + 1 // NOTE: This might need adjustment for displays if extras don't count
  };

  // Update Score
  newState.score.runs += runs;
  if (isWicket) {
    newState.score.wickets += 1;
  }

  // Add to current over
  newState.currentOver.push(newBall);

  // Update Overs/Balls count
  if (validBall) {
    newState.score.balls += 1;
  }

  // Check Over Completion
  if (newState.score.balls >= 6) {
    // Over Complete
    const completedOver = {
      overNumber: newState.score.overs + 1,
      balls: [...newState.currentOver],
      bowler: newState.bowler,
      runsConceded: newState.currentOver.reduce((sum, ball) => sum + ball.runs, 0),
      wicketsTaken: newState.currentOver.filter(b => b.isWicket).length,
    };

    newState.history.push(completedOver);
    newState.currentOver = [];
    newState.score.overs += 1;
    newState.score.balls = 0;

    // Rotate Strike handling? (Not implemented as per requirements "Does not show individual batter scores")
    // But we might need to swap striker/non-striker logic if we were tracking it. 
    // For now, keep generic.

    // Change Bowler Logic?
    // "Bowler 1" -> prompt for next? Or just "Bowler 2" auto?
    // Requirements say "Current Bowler/Batter View (Generic)". 
    // We'll leave it as is or toggle. Let's toggle to generic "Next Bowler"
    newState.bowler = newState.bowler === 'Bowler 1' ? 'Bowler 2' : 'Bowler 1';
  }

  // Check Match Completion
  if (newState.score.overs >= newState.totalOvers || newState.score.wickets >= 10) {
    newState.isMatchComplete = true;
    // Determine winner logic if needed (requires innings 2)
  }

  return newState;
};

/**
 * Undo the last ball
 * @param {object} matchState 
 */
export const undoLastBall = (matchState) => {
  const newState = JSON.parse(JSON.stringify(matchState));

  // If match was complete, un-complete it
  if (newState.isMatchComplete) {
    newState.isMatchComplete = false;
  }

  // Check if current over has balls
  if (newState.currentOver.length > 0) {
    const lastBall = newState.currentOver.pop();

    // Revert Score
    newState.score.runs -= lastBall.runs;
    if (lastBall.isWicket) {
      newState.score.wickets -= 1;
    }
    if (lastBall.isValid) {
      newState.score.balls -= 1;
    }

    return newState;
  }

  // If current over is empty, check history to revert over completion
  if (newState.history.length > 0) {
    const lastOver = newState.history.pop();
    newState.currentOver = lastOver.balls;
    newState.score.overs -= 1;
    newState.score.balls = 6; // It was a complete over

    // Now pop the last ball of that over
    // RECURSIVE CALL or just manual logic?
    // Manual logic to be safe and avoid recursion depth issues (though unlikely here)
    // Actually, pop the ball now that it's back in currentOver

    const lastBall = newState.currentOver.pop();
    // Revert Score
    newState.score.runs -= lastBall.runs;
    if (lastBall.isWicket) {
      newState.score.wickets -= 1;
    }
    if (lastBall.isValid) {
      newState.score.balls -= 1;
    }

    // Revert Bowler change?
    // If we swapped bowler at end of over, swap back
    newState.bowler = newState.bowler === 'Bowler 1' ? 'Bowler 2' : 'Bowler 1';

    return newState;
  }

  // Nothing to undo
  return newState;
};
