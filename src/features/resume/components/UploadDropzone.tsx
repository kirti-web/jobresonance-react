import { UploadCloud } from 'lucide-react';
import { useState, type ChangeEvent, type DragEvent } from 'react';
import { toast } from 'sonner';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';

const ACCEPTED = '.pdf,.doc,.docx';

export function UploadDropzone() {
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    toast(`Received ${file.name}`, { description: siteConfig.demoNotice });
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFile(event.target.files?.[0]);
    event.target.value = '';
  };

  return (
    <label
      htmlFor="resume-upload"
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => {
        setDragging(false);
      }}
      onDrop={handleDrop}
      className={cn(
        'flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors focus-within:border-primary',
        dragging ? 'border-primary bg-primary-soft' : 'border-border hover:border-primary/60',
      )}
    >
      <UploadCloud aria-hidden className="size-8 text-primary" />
      <span className="mt-3 text-sm font-medium text-fg">Drop a new resume or browse</span>
      <span className="mt-1 text-xs text-muted">PDF or Word, up to 5 MB</span>
      <input
        id="resume-upload"
        type="file"
        accept={ACCEPTED}
        className="sr-only"
        onChange={handleChange}
      />
    </label>
  );
}
