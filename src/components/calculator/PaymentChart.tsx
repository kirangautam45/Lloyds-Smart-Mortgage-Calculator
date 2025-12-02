import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrencyPrecise } from '@/lib/calculations';
import type { MonthlyPayment } from '@/types/mortgage';

interface PaymentChartProps {
  monthlyPayment: MonthlyPayment;
}

const COLORS = {
  principalAndInterest: 'hsl(220, 70%, 50%)',
  propertyTax: 'hsl(160, 60%, 45%)',
  insurance: 'hsl(30, 80%, 55%)',
  pmi: 'hsl(280, 65%, 60%)',
  hoa: 'hsl(340, 75%, 55%)',
};

export function PaymentChart({ monthlyPayment }: PaymentChartProps) {
  const data = [
    {
      name: 'Principal & Interest',
      value: monthlyPayment.principal + monthlyPayment.interest,
      color: COLORS.principalAndInterest,
    },
    {
      name: 'Property Tax',
      value: monthlyPayment.propertyTax,
      color: COLORS.propertyTax,
    },
    {
      name: 'Home Insurance',
      value: monthlyPayment.homeInsurance,
      color: COLORS.insurance,
    },
    {
      name: 'PMI',
      value: monthlyPayment.pmi,
      color: COLORS.pmi,
    },
    {
      name: 'HOA Fees',
      value: monthlyPayment.hoaFees,
      color: COLORS.hoa,
    },
  ].filter(item => item.value > 0);

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
          <p className="font-medium">{payload[0].name}</p>
          <p className="text-muted-foreground">
            {formatCurrencyPrecise(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Payment Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value: string) => (
                  <span className="text-sm text-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
