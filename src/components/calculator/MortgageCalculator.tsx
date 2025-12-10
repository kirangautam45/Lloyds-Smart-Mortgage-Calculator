import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { CoreInputs } from './CoreInputs';
import { AdditionalCosts } from './AdditionalCosts';
import { PaymentSummary } from './PaymentSummary';
import { PaymentChart } from './PaymentChart';
import { AmortizationChart } from './AmortizationChart';
import { AmortizationTable } from './AmortizationTable';
import { useMortgageCalculator } from '@/hooks/useMortgageCalculator';
import { DEFAULT_INPUTS } from '@/lib/constants';
import { ChevronDown, ChevronUp, Calculator, PieChart, TrendingUp, Table } from 'lucide-react';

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
      <header className="border-b bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                Mortgage Calculator
              </h1>
              <p className="text-muted-foreground text-sm mt-0.5">
                Plan your home financing with confidence
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[1fr,400px]">
          {/* Left Column - Inputs */}
          <div className="space-y-6">
            <Card className="card-enhanced border-0">
              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-semibold">Mortgage Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-4">
                <CoreInputs inputs={inputs} onUpdate={updateInput} />

                {/* Progressive disclosure toggle */}
                <Button
                  variant="outline"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full justify-between h-12 rounded-xl border-dashed hover:border-primary/50 hover:bg-primary/5 transition-all"
                  aria-expanded={showAdvanced}
                  aria-controls="additional-costs"
                >
                  <span className="font-medium">Additional Costs</span>
                  <div className={`p-1 rounded-md bg-muted transition-transform duration-200 ${showAdvanced ? 'rotate-180' : ''}`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </Button>

                {showAdvanced && (
                  <div id="additional-costs" className="animate-in pt-2">
                    <AdditionalCosts inputs={inputs} onUpdate={updateInput} />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Results (Sticky on desktop) */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <PaymentSummary
              monthlyPayment={monthlyPayment}
              summary={summary}
              loanAmount={loanAmount}
            />
          </div>
        </div>

        {/* Charts and Amortization */}
        <div className="mt-10">
          <Tabs defaultValue="breakdown" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-14 p-1.5 bg-muted/50 rounded-xl">
              <TabsTrigger
                value="breakdown"
                className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm flex items-center gap-2 font-medium"
              >
                <PieChart className="w-4 h-4" />
                <span className="hidden sm:inline">Payment Breakdown</span>
                <span className="sm:hidden">Breakdown</span>
              </TabsTrigger>
              <TabsTrigger
                value="overtime"
                className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm flex items-center gap-2 font-medium"
              >
                <TrendingUp className="w-4 h-4" />
                <span className="hidden sm:inline">Over Time</span>
                <span className="sm:hidden">Timeline</span>
              </TabsTrigger>
              <TabsTrigger
                value="schedule"
                className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm flex items-center gap-2 font-medium"
              >
                <Table className="w-4 h-4" />
                <span className="hidden sm:inline">Amortization</span>
                <span className="sm:hidden">Schedule</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="breakdown" className="mt-6">
              <Card className="card-enhanced border-0">
                <PaymentChart monthlyPayment={monthlyPayment} />
              </Card>
            </TabsContent>

            <TabsContent value="overtime" className="mt-6">
              <Card className="card-enhanced border-0">
                <AmortizationChart schedule={amortizationSchedule} />
              </Card>
            </TabsContent>

            <TabsContent value="schedule" className="mt-6">
              <Card className="card-enhanced border-0">
                <AmortizationTable schedule={amortizationSchedule} />
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            This calculator provides estimates for informational purposes only.
            Actual mortgage terms and payments may vary based on your lender.
          </p>
        </div>
      </footer>
    </div>
  );
}
