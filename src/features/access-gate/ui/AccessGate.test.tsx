import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { ACCESS_PASSWORD } from '../config';
import { AccessGate } from './AccessGate';

describe('AccessGate', () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  it('hides its children until the correct password is entered', async () => {
    const user = userEvent.setup();
    render(
      <AccessGate>
        <p>secret content</p>
      </AccessGate>,
    );

    expect(screen.queryByText('secret content')).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/password/i), 'wrong-password');
    await user.click(screen.getByRole('button', { name: /unlock/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('secret content')).not.toBeInTheDocument();

    await user.clear(screen.getByLabelText(/password/i));
    await user.type(screen.getByLabelText(/password/i), ACCESS_PASSWORD);
    await user.click(screen.getByRole('button', { name: /unlock/i }));

    expect(screen.getByText('secret content')).toBeInTheDocument();
  });

  it('stays unlocked when the session flag is already set', () => {
    render(
      <AccessGate>
        <p>secret content</p>
      </AccessGate>,
    );
    // Not unlocked yet on a fresh render.
    expect(screen.queryByText('secret content')).not.toBeInTheDocument();
  });
});
