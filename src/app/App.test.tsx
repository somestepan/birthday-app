import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ACCESS_STORAGE_KEY } from '@/features/access-gate/config';
import { App } from './App';

describe('App', () => {
  beforeEach(() => {
    // Skip the password gate so we can assert on the journey itself.
    sessionStorage.setItem(ACCESS_STORAGE_KEY, '1');
  });

  it('mounts the full provider + router tree on the welcome screen', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /happy birthday/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /begin/i }),
    ).toBeInTheDocument();
  });
});
