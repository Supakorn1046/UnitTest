import { merge } from '../src/merge';

describe('merge function', () => {
  test('correctly merges three sorted arrays', () => {
    const collection1 = [1, 3, 5];
    const collection2 = [2, 4, 6];
    const collection3 = [9, 7, 5, 3, 1]; 

    const result = merge(collection1, collection2, collection3);
    expect(result).toEqual([1, 1, 2, 3, 3, 4, 5, 5, 6, 7, 9]);
  });

  test('handles empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([5, 6], [], [])).toEqual([5, 6]);
    expect(merge([], [3, 4], [])).toEqual([3, 4]);
    expect(merge([], [], [9, 7])).toEqual([7, 9]);
  });

  test('handles arrays with different lengths', () => {
    const collection1 = [1, 5];
    const collection2 = [2, 3, 6, 8];
    const collection3 = [9, 4]; 

    const result = merge(collection1, collection2, collection3);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 8, 9]);
  });
});