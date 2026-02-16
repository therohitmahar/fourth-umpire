import { describe, it, expect } from 'vitest';
import { addBall, undoLastBall, INITIAL_MATCH_STATE, BALL_TYPES, calculateScore } from './scoringEngine';

describe('scoringEngine', () => {
  it('should initialize match state correctly', () => {
    expect(INITIAL_MATCH_STATE.totalRuns).toBe(0);
    expect(INITIAL_MATCH_STATE.wickets).toBe(0);
    expect(INITIAL_MATCH_STATE.oversBowled).toBe(0);
  });

  it('should add a legal ball correctly (0 runs)', () => {
    const newState = addBall(INITIAL_MATCH_STATE, { runs: 0, type: BALL_TYPES.LEGAL });
    expect(newState.totalRuns).toBe(0);
    expect(newState.ballsBowledInCurrentOver).toBe(1);
    expect(newState.currentOver.length).toBe(1);
  });

  it('should add runs correctly (4 runs)', () => {
    const newState = addBall(INITIAL_MATCH_STATE, { runs: 4, type: BALL_TYPES.LEGAL });
    expect(newState.totalRuns).toBe(4);
    expect(newState.ballsBowledInCurrentOver).toBe(1);
  });

  it('should handle wicket correctly', () => {
    const newState = addBall(INITIAL_MATCH_STATE, { runs: 0, isWicket: true, type: BALL_TYPES.LEGAL });
    expect(newState.wickets).toBe(1);
    expect(newState.ballsBowledInCurrentOver).toBe(1);
  });

  it('should handle extras (Wide) correctly', () => {
    const newState = addBall(INITIAL_MATCH_STATE, { runs: 1, type: BALL_TYPES.WIDE });
    // 1 run for wide + 1 run ran = 2 runs
    expect(newState.totalRuns).toBe(2);
    // Wide does not count as a legal ball for the over
    expect(newState.ballsBowledInCurrentOver).toBe(0);
    expect(newState.currentOver.length).toBe(1);
  });

  it('should handle extras (No Ball) correctly', () => {
    const newState = addBall(INITIAL_MATCH_STATE, { runs: 4, type: BALL_TYPES.NO_BALL });
    // 1 run for NB + 4 runs hit = 5 runs
    expect(newState.totalRuns).toBe(5);
    // No ball does not count as valid ball
    expect(newState.ballsBowledInCurrentOver).toBe(0);
  });

  it('should complete an over after 6 legal balls', () => {
    let state = INITIAL_MATCH_STATE;
    // Bowl 5 balls
    for (let i = 0; i < 5; i++) {
      state = addBall(state, { runs: 1, type: BALL_TYPES.LEGAL });
    }
    expect(state.oversBowled).toBe(0);
    expect(state.ballsBowledInCurrentOver).toBe(5);

    // Bowl 6th ball
    state = addBall(state, { runs: 1, type: BALL_TYPES.LEGAL });

    expect(state.oversBowled).toBe(1);
    expect(state.ballsBowledInCurrentOver).toBe(0);
    expect(state.currentOver.length).toBe(0);
    expect(state.history.length).toBe(1);
  });

  it('should undo the last ball/action', () => {
    let state = addBall(INITIAL_MATCH_STATE, { runs: 4, type: BALL_TYPES.LEGAL });
    expect(state.totalRuns).toBe(4);

    state = undoLastBall(state);
    expect(state.totalRuns).toBe(0);
    expect(state.ballsBowledInCurrentOver).toBe(0);
  });

  it('should undo across overs', () => {
    let state = INITIAL_MATCH_STATE;
    // Complete an over
    for (let i = 0; i < 6; i++) {
      state = addBall(state, { runs: 1, type: BALL_TYPES.LEGAL });
    }
    expect(state.oversBowled).toBe(1);

    // Undo the last ball (which completed the over)
    state = undoLastBall(state);

    expect(state.oversBowled).toBe(0);
    expect(state.ballsBowledInCurrentOver).toBe(5);
    expect(state.history.length).toBe(0);
    expect(state.currentOver.length).toBe(5);
  });
});
