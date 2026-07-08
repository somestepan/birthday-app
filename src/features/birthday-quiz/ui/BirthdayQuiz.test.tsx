import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { QUESTIONS } from '@/entities/question';
import { BirthdayQuiz } from './BirthdayQuiz';

describe('BirthdayQuiz', () => {
  it('asks the user to pick an answer before checking', async () => {
    render(<BirthdayQuiz onComplete={vi.fn()} />);

    await userEvent.click(screen.getByRole('button', { name: /check answer/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/pick an answer/i);
  });

  it('reveals positive feedback for a correct answer', async () => {
    render(<BirthdayQuiz onComplete={vi.fn()} />);

    const first = QUESTIONS[0];
    const correctOption = first.options[first.correctIndex];

    await userEvent.click(screen.getByRole('radio', { name: correctOption }));
    await userEvent.click(screen.getByRole('button', { name: /check answer/i }));

    expect(await screen.findByRole('status')).toHaveTextContent(/correct/i);
    expect(
      screen.getByRole('button', { name: /next question/i }),
    ).toBeInTheDocument();
  });
});
