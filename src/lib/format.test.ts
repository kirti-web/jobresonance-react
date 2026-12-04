import { describe, expect, it } from 'vitest';
import {
  formatDate,
  formatExperience,
  formatMonthRange,
  formatSalaryRange,
  getInitials,
} from './format';

describe('formatters', () => {
  it('formats ISO dates in UTC regardless of the local time zone', () => {
    expect(formatDate('2026-10-04T23:30:00Z')).toBe('Oct 4, 2026');
  });

  it('formats open-ended month ranges as "Present"', () => {
    expect(formatMonthRange('2023-03-01T00:00:00Z', null)).toBe('Mar 2023 - Present');
  });

  it('formats salary ranges compactly', () => {
    expect(formatSalaryRange({ min: 120000, max: 150000, currency: 'USD' })).toBe('$120K - $150K');
  });

  it('formats experience ranges and open-ended minimums', () => {
    expect(formatExperience({ min: 3, max: 5 })).toBe('3-5 yrs');
    expect(formatExperience({ min: 5, max: 5 })).toBe('5+ yrs');
  });

  it('derives up to two initials', () => {
    expect(getInitials('Maya Okafor')).toBe('MO');
    expect(getInitials('  hudson   analytics group ')).toBe('HA');
  });
});
