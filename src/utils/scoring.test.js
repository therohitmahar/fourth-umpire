import { describe, it, expect } from 'vitest';
import { createMatch, bowlBall, undoLastBall, BALL_OUTCOMES } from './scoring';

describe('Scoring Logic', () => {
  it('should create a new match correctly', () => {
    const match = createMatch(10, 'India', 'Australia');
    expect(match.totalOvers).toBe(10);
    expect(match.teams.batting).toBe('India');
    expect(match.score.runs).toBe(0);
    expect(match.score.balls).toBe(0);
  });

  it('should update score for valid runs', () => {
    let match = createMatch();
    match = bowlBall(match, BALL_OUTCOMES.FOUR);
    expect(match.score.runs).toBe(4);
    expect(match.score.balls).toBe(1);
    expect(match.currentOver.length).toBe(1);
  });

  it('should handle wides correctly', () => {
    let match = createMatch();
    match = bowlBall(match, BALL_OUTCOMES.WIDE);
    expect(match.score.runs).toBe(1);
    expect(match.score.balls).toBe(0); // Ball count shouldn't increase
    expect(match.currentOver.length).toBe(1);
  });

  it('should handle wickets correctly', () => {
    let match = createMatch();
    match = bowlBall(match, BALL_OUTCOMES.WICKET);
    expect(match.score.wickets).toBe(1);
    expect(match.score.balls).toBe(1);
  });

  it('should complete an over after 6 valid balls', () => {
    let match = createMatch();
    for (let i = 0; i < 6; i++) {
      match = bowlBall(match, BALL_OUTCOMES.ONE);
    }
    expect(match.score.runs).toBe(6);
    expect(match.score.overs).toBe(1);
    expect(match.score.balls).toBe(0);
    expect(match.currentOver.length).toBe(0);
    expect(match.history.length).toBe(1);
  });

  it('should undo the last ball in current over', () => {
    let match = createMatch();
    match = bowlBall(match, BALL_OUTCOMES.SIX);
    match = undoLastBall(match);
    expect(match.score.runs).toBe(0);
    expect(match.score.balls).toBe(0);
    expect(match.currentOver.length).toBe(0);
  });

  it('should undo across overs', () => {
    let match = createMatch();
    // Bowl full over
    for (let i = 0; i < 6; i++) {
      match = bowlBall(match, BALL_OUTCOMES.ONE);
    }
    expect(match.score.overs).toBe(1);

    // Undo last ball (which completed the over)
    match = undoLastBall(match);

    expect(match.score.overs).toBe(0);
    expect(match.score.balls).toBe(5);
    expect(match.score.runs).toBe(5);
    expect(match.currentOver.length).toBe(5);
    expect(match.history.length).toBe(0);
  });
});
