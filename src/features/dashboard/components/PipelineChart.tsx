import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import type { PipelineStage } from '@/types/domain';

const axisTick = { fill: 'var(--muted)', fontSize: 12 };

export function PipelineChart({ pipeline }: { pipeline: PipelineStage[] }) {
  const summary = pipeline.map(({ stage, count }) => `${stage}: ${count}`).join(', ');

  return (
    <Card>
      <CardHeader
        title="Hiring pipeline"
        description="Candidates at each stage across open roles"
      />
      <CardContent>
        <figure className="h-72">
          <figcaption className="sr-only">Hiring pipeline. {summary}.</figcaption>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={pipeline} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
              <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
              <XAxis dataKey="stage" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} allowDecimals={false} />
              <Tooltip
                cursor={{ fill: 'var(--surface-2)' }}
                contentStyle={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  color: 'var(--fg)',
                }}
              />
              <Bar
                dataKey="count"
                name="Candidates"
                fill="var(--primary)"
                radius={[6, 6, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </figure>
      </CardContent>
    </Card>
  );
}
