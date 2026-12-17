import { describe, it, expect } from 'vitest';

import { Matrix } from '../..';

describe('isDistance zero diagonal check', () => {
  it('should treat a loosely-equal zero diagonal as zero', () => {
    // A matrix-like whose accessor yields BigInt values: 0n == 0 but 0n !== 0.
    const values = [
      [0n, 1n],
      [1n, 0n],
    ];
    const matrix = new Matrix(2, 2);
    matrix.get = (i, j) => values[i][j];

    let result;
    try {
      result = matrix.isDistance();
    } catch (error) {
      throw new Error(
        `expected isDistance() to return true, got ${error.name}: ${error.message}`,
      );
    }
    expect(result).toBe(true);
  });
});
