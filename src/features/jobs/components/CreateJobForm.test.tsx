import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CreateJobForm } from './CreateJobForm';

function setup() {
  const onSubmit = vi.fn();
  render(<CreateJobForm onSubmit={onSubmit} onCancel={vi.fn()} />);
  return { onSubmit, user: userEvent.setup() };
}

describe('CreateJobForm', () => {
  it('shows validation errors and does not submit an empty form', async () => {
    const { onSubmit, user } = setup();

    await user.click(screen.getByRole('button', { name: 'Create job' }));

    expect(screen.getByLabelText('Job title')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Location is required.')).toBeInTheDocument();
    expect(screen.getByText('Add at least one skill.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('rejects a maximum salary below the minimum', async () => {
    const { onSubmit, user } = setup();

    await user.type(screen.getByLabelText('Salary min (USD)'), '150000');
    await user.type(screen.getByLabelText('Salary max (USD)'), '90000');
    await user.click(screen.getByRole('button', { name: 'Create job' }));

    expect(screen.getByText('Maximum must be at least the minimum.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits a parsed, typed draft when the form is valid', async () => {
    const { onSubmit, user } = setup();

    await user.type(screen.getByLabelText('Job title'), '  Staff Data Engineer ');
    await user.type(screen.getByLabelText('Location'), 'Remote (US)');
    await user.selectOptions(screen.getByLabelText('Work mode'), 'Hybrid');
    await user.type(screen.getByLabelText('Salary min (USD)'), '170000');
    await user.type(screen.getByLabelText('Salary max (USD)'), '200000');
    await user.type(screen.getByLabelText('Required skills'), 'Python, SQL, python, , dbt');
    await user.click(screen.getByRole('button', { name: 'Create job' }));

    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Staff Data Engineer',
      location: 'Remote (US)',
      workMode: 'Hybrid',
      jobType: 'Full-time',
      status: 'published',
      requiredSkills: ['Python', 'SQL', 'python', 'dbt'],
      salary: { min: 170000, max: 200000, currency: 'USD' },
    });
  });
});
