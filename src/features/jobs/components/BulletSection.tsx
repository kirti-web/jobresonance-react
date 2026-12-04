import { Card, CardContent, CardHeader } from '@/components/ui/Card';

export function BulletSection({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader title={title} />
      <CardContent>
        <ul className="list-disc space-y-2 pl-5 text-sm text-fg marker:text-primary">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
