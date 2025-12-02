import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/calculations';
import type { AmortizationEntry } from '@/types/mortgage';

interface AmortizationChartProps {
  schedule: AmortizationEntry[];
}

export function AmortizationChart({ schedule }: AmortizationChartProps) {
  // Sample data points for chart (every 12 months to reduce clutter)
  const chartData = schedule
    .filter((_, index) => index % 12 === 0 || index === schedule.length - 1)
    .map((entry) => ({
      year: Math.ceil(entry.paymentNumber / 12),
      balance: entry.remainingBalance,
      principal: entry.totalPrincipalPaid,
      interest: entry.totalInterestPaid,
    }));

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: number }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
          <p className="font-medium mb-2">Year {label}</p>
          {payload.map((item, index) => (
            <p key={index} className="text-sm" style={{ color: item.color }}>
              {item.name}: {formatCurrency(item.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Balance Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="year"
                tickFormatter={(value) => `Yr ${value}`}
                className="text-muted-foreground"
              />
              <YAxis
                tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`}
                className="text-muted-foreground"
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="balance"
                name="Remaining Balance"
                stackId="1"
                stroke="hsl(220, 70%, 50%)"
                fill="hsl(220, 70%, 50%)"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="principal"
                name="Total Principal Paid"
                stackId="2"
                stroke="hsl(160, 60%, 45%)"
                fill="hsl(160, 60%, 45%)"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="interest"
                name="Total Interest Paid"
                stackId="3"
                stroke="hsl(30, 80%, 55%)"
                fill="hsl(30, 80%, 55%)"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
