import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CoreInputs } from './CoreInputs';
import { AdditionalCosts } from './AdditionalCosts';
import { PaymentSummary } from './PaymentSummary';
import { PaymentChart } from './PaymentChart';
import { AmortizationChart } from './AmortizationChart';
import { AmortizationTable } from './AmortizationTable';
import { useMortgageCalculator } from '@/hooks/useMortgageCalculator';
import { DEFAULT_INPUTS } from '@/lib/constants';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function MortgageCalculator() {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const {
    inputs,
    updateInput,
    loanAmount,
    monthlyPayment,
    summary,
    amortizationSchedule,
  } = useMortgageCalculator(DEFAULT_INPUTS);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold tracking-tight">Mortgage Calculator</h1>
          <p className="text-muted-foreground mt-1">
            Calculate your monthly mortgage payments and explore amortization schedules
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
          {/* Left Column - Inputs */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Mortgage Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <CoreInputs inputs={inputs} onUpdate={updateInput} />

                {/* Progressive disclosure toggle */}
                <Button
                  variant="ghost"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full justify-between"
                  aria-expanded={showAdvanced}
                  aria-controls="additional-costs"
                >
                  <span>Additional Costs</span>
                  {showAdvanced ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>

                {showAdvanced && (
                  <div id="additional-costs">
                    <AdditionalCosts inputs={inputs} onUpdate={updateInput} />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Results (Sticky on desktop) */}
          <div className="lg:sticky lg:top-4 lg:self-start">
            <PaymentSummary
              monthlyPayment={monthlyPayment}
              summary={summary}
              loanAmount={loanAmount}
            />
          </div>
        </div>

        {/* Charts and Amortization */}
        <div className="mt-8">
          <Tabs defaultValue="breakdown" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="breakdown">Payment Breakdown</TabsTrigger>
              <TabsTrigger value="overtime">Over Time</TabsTrigger>
              <TabsTrigger value="schedule">Amortization</TabsTrigger>
            </TabsList>

            <TabsContent value="breakdown">
              <PaymentChart monthlyPayment={monthlyPayment} />
            </TabsContent>

            <TabsContent value="overtime">
              <AmortizationChart schedule={amortizationSchedule} />
            </TabsContent>

            <TabsContent value="schedule">
              <AmortizationTable schedule={amortizationSchedule} />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            This calculator provides estimates for informational purposes only.
            Actual mortgage terms and payments may vary.
          </p>
        </div>
      </footer>
    </div>
  );
}
