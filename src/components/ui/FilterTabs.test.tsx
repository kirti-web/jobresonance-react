import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FilterTabs } from './FilterTabs';

const options = [
  { value: 'all', label: 'All', count: 7 },
  { value: 'offer', label: 'Offer', count: 1 },
] as const;

describe('FilterTabs', () => {
  it('marks only the selected option as pressed', () => {
    render(<FilterTabs label="Status" options={options} value="all" onChange={vi.fn()} />);

    expect(screen.getByRole('group', { name: 'Status' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'All 7' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Offer 1' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('reports the chosen value', async () => {
    const onChange = vi.fn();
    render(<FilterTabs label="Status" options={options} value="all" onChange={onChange} />);

    await userEvent.click(screen.getByRole('button', { name: 'Offer 1' }));

    expect(onChange).toHaveBeenCalledWith('offer');
  });
});
