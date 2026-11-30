import { describe, it, expect } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('puts the new city at the top of the list', () => {
    expect(addRecent(['Astana', 'Almaty'], 'Shymkent')).toEqual([
      'Shymkent',
      'Astana',
      'Almaty',
    ]);
  });

  it('deduplicates case-insensitively and moves the city to the top', () => {
    expect(addRecent(['Astana', 'Almaty', 'Shymkent'], 'almaty')).toEqual([
      'almaty',
      'Astana',
      'Shymkent',
    ]);
  });

  it('trims spaces and ignores empty input', () => {
    const list = ['Almaty'];
    expect(addRecent(list, '   ')).toBe(list);
    expect(addRecent(list, '  Astana  ')).toEqual(['Astana', 'Almaty']);
  });

  it('limits the list to 5 items', () => {
    const list = ['A', 'B', 'C', 'D', 'E'];
    const result = addRecent(list, 'F');
    expect(result).toHaveLength(5);
    expect(result).toEqual(['F', 'A', 'B', 'C', 'D']);
  });
});

describe('removeRecent', () => {
  it('removes a city case-insensitively', () => {
    expect(removeRecent(['Astana', 'Almaty'], 'ALMATY')).toEqual(['Astana']);
  });

  it('leaves the list unchanged when the city is absent', () => {
    expect(removeRecent(['Astana'], 'Paris')).toEqual(['Astana']);
  });

  it('removes a city ignoring surrounding spaces and case', () => {
  expect(removeRecent(['Almaty', 'Shymkent'], ' shymkent')).toEqual(['Almaty']);
});
});