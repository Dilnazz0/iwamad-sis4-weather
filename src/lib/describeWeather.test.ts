import { describe, it, expect } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('returns Clear for code 0', () => {
    expect(describeWeather(0)).toBe('Clear');
  });

  it('returns Partly cloudy for code 1 and 2', () => {
    expect(describeWeather(1)).toBe('Partly cloudy');
    expect(describeWeather(2)).toBe('Partly cloudy');
  });

  it('returns Cloudy for code 3', () => {
    expect(describeWeather(3)).toBe('Cloudy');
  });

  it('returns Fog for code 45 and 48', () => {
    expect(describeWeather(45)).toBe('Fog');
    expect(describeWeather(48)).toBe('Fog');
  });

  it('returns Drizzle for codes 51-57', () => {
    expect(describeWeather(51)).toBe('Drizzle');
    expect(describeWeather(55)).toBe('Drizzle');
    expect(describeWeather(57)).toBe('Drizzle');
  });

  it('returns Rain for rain codes', () => {
    expect(describeWeather(61)).toBe('Rain');
    expect(describeWeather(67)).toBe('Rain');
    expect(describeWeather(80)).toBe('Rain');
    expect(describeWeather(82)).toBe('Rain');
  });

  it('returns Snow for snow codes', () => {
    expect(describeWeather(71)).toBe('Snow');
    expect(describeWeather(77)).toBe('Snow');
    expect(describeWeather(85)).toBe('Snow');
    expect(describeWeather(86)).toBe('Snow');
  });

  it('returns Thunderstorm for codes 95-99', () => {
    expect(describeWeather(95)).toBe('Thunderstorm');
    expect(describeWeather(99)).toBe('Thunderstorm');
  });

  it('returns Unknown for unsupported codes', () => {
    expect(describeWeather(10)).toBe('Unknown');
    expect(describeWeather(100)).toBe('Unknown');
    expect(describeWeather(-1)).toBe('Unknown');
  });
});