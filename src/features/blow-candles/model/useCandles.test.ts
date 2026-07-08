import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useCandles } from './useCandles';

describe('useCandles', () => {
  it('starts with every candle lit', () => {
    const { result } = renderHook(() => useCandles(3));

    expect(result.current.litCount).toBe(3);
    expect(result.current.allOut).toBe(false);
  });

  it('extinguishes a single candle once', () => {
    const { result } = renderHook(() => useCandles(3));

    act(() => result.current.extinguish(0));
    act(() => result.current.extinguish(0));

    expect(result.current.litCount).toBe(2);
  });

  it('marks allOut after every candle is extinguished', () => {
    const { result } = renderHook(() => useCandles(2));

    act(() => result.current.extinguishAll());

    expect(result.current.allOut).toBe(true);
    expect(result.current.litCount).toBe(0);
  });
});
