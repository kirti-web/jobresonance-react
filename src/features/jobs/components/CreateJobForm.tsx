import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import type { JobDraft, JobFormErrors, JobFormField, JobFormValues } from '../types';
import { draftStatuses, emptyJobForm, jobTypes, parseJobForm, workModes } from '../utils/jobForm';

const toOptions = (values: readonly string[]) =>
  values.map((value) => ({ value, label: value.charAt(0).toUpperCase() + value.slice(1) }));

interface CreateJobFormProps {
  onSubmit: (draft: JobDraft) => void;
  onCancel: () => void;
}

export function CreateJobForm({ onSubmit, onCancel }: CreateJobFormProps) {
  const [values, setValues] = useState<JobFormValues>(emptyJobForm);
  const [errors, setErrors] = useState<JobFormErrors>({});

  const field = (name: JobFormField) => ({
    id: `job-${name}`,
    name,
    value: values[name],
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `job-${name}-message` : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [name]: event.target.value }));
    },
  });

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = parseJobForm(values);
    if (result.ok) onSubmit(result.data);
    else setErrors(result.errors);
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <FormField id="job-title" label="Job title" error={errors.title} className="sm:col-span-2">
        <Input placeholder="e.g. Senior Data Engineer" {...field('title')} />
      </FormField>
      <FormField
        id="job-location"
        label="Location"
        error={errors.location}
        className="sm:col-span-2"
      >
        <Input placeholder="e.g. New York, NY" {...field('location')} />
      </FormField>
      <FormField id="job-workMode" label="Work mode" error={errors.workMode}>
        <Select options={toOptions(workModes)} {...field('workMode')} />
      </FormField>
      <FormField id="job-jobType" label="Job type" error={errors.jobType}>
        <Select options={toOptions(jobTypes)} {...field('jobType')} />
      </FormField>
      <FormField id="job-salaryMin" label="Salary min (USD)" error={errors.salaryMin}>
        <Input
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="120000"
          {...field('salaryMin')}
        />
      </FormField>
      <FormField id="job-salaryMax" label="Salary max (USD)" error={errors.salaryMax}>
        <Input
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="150000"
          {...field('salaryMax')}
        />
      </FormField>
      <FormField
        id="job-skills"
        label="Required skills"
        hint="Separate skills with commas."
        error={errors.skills}
        className="sm:col-span-2"
      >
        <Input placeholder="Python, SQL, dbt" {...field('skills')} />
      </FormField>
      <FormField id="job-status" label="Status" error={errors.status}>
        <Select options={toOptions(draftStatuses)} {...field('status')} />
      </FormField>

      <div className="flex justify-end gap-2 border-t border-border pt-4 sm:col-span-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Create job</Button>
      </div>
    </form>
  );
}
