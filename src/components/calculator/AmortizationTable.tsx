import { useState, useMemo } from 'react';
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatCurrencyPrecise } from '@/lib/calculations';
import { format } from 'date-fns';
import type { AmortizationEntry } from '@/types/mortgage';
import { ChevronLeft, ChevronRight, Calendar, TrendingDown, Percent } from 'lucide-react';

interface AmortizationTableProps {
  schedule: AmortizationEntry[];
}

const ITEMS_PER_PAGE = 12;

export function AmortizationTable({ schedule }: AmortizationTableProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(schedule.length / ITEMS_PER_PAGE);
  const totalYears = Math.ceil(schedule.length / 12);

  const startIndex = currentPage * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, schedule.length);
  const currentEntries = schedule.slice(startIndex, endIndex);

  const currentYear = Math.floor(startIndex / 12) + 1;

  // Calculate year summary stats
  const yearStats = useMemo(() => {
    const yearStartIndex = (currentYear - 1) * 12;
    const yearEndIndex = Math.min(currentYear * 12, schedule.length);
    const yearEntries = schedule.slice(yearStartIndex, yearEndIndex);

    if (yearEntries.length === 0) return null;

    const totalPrincipal = yearEntries.reduce((sum, e) => sum + e.principal, 0);
    const totalInterest = yearEntries.reduce((sum, e) => sum + e.interest, 0);
    const startBalance = yearStartIndex > 0 ? schedule[yearStartIndex - 1].remainingBalance : schedule[0].remainingBalance + schedule[0].principal;
    const endBalance = yearEntries[yearEntries.length - 1].remainingBalance;
    const principalPercentage = (totalPrincipal / (totalPrincipal + totalInterest)) * 100;

    return {
      totalPrincipal,
      totalInterest,
      startBalance,
      endBalance,
      balanceReduction: startBalance - endBalance,
      principalPercentage,
    };
  }, [schedule, currentYear]);

  return (
    <>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <CardTitle className="text-lg">Amortization Schedule</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              aria-label="Previous page"
              className="h-9 w-9"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex flex-col items-center min-w-[120px]">
              <span className="text-sm font-semibold">Year {currentYear}</span>
              <span className="text-xs text-muted-foreground">of {totalYears} years</span>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage >= totalPages - 1}
              aria-label="Next page"
              className="h-9 w-9"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Year Summary Stats */}
        {yearStats && (
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-green-50 dark:bg-green-950/30 rounded-lg p-3 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingDown className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                <span className="text-xs text-green-700 dark:text-green-400 font-medium">Principal Paid</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-green-700 dark:text-green-300">
                {formatCurrency(Math.round(yearStats.totalPrincipal))}
              </div>
              <div className="text-xs text-green-600/70 dark:text-green-400/70 mt-0.5">
                {yearStats.principalPercentage.toFixed(0)}% of payment
              </div>
            </div>
            <div className="bg-amber-50 dark:bg-amber-950/30 rounded-lg p-3 border border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-1.5 mb-1">
                <Percent className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span className="text-xs text-amber-700 dark:text-amber-400 font-medium">Interest Paid</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-amber-700 dark:text-amber-300">
                {formatCurrency(Math.round(yearStats.totalInterest))}
              </div>
              <div className="text-xs text-amber-600/70 dark:text-amber-400/70 mt-0.5">
                {(100 - yearStats.principalPercentage).toFixed(0)}% of payment
              </div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-1.5 mb-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span className="text-xs text-blue-700 dark:text-blue-400 font-medium">Balance Drop</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-blue-700 dark:text-blue-300">
                {formatCurrency(Math.round(yearStats.balanceReduction))}
              </div>
              <div className="text-xs text-blue-600/70 dark:text-blue-400/70 mt-0.5">
                {formatCurrency(Math.round(yearStats.endBalance))} left
              </div>
            </div>
          </div>
        )}
      </CardHeader>
      <CardContent className="pt-0">
        {/* Desktop Table */}
        <div className="hidden sm:block overflow-x-auto -mx-6 px-6">
          <table className="w-full text-sm" aria-label="Amortization schedule">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-2 font-medium text-muted-foreground">#</th>
                <th className="text-left py-3 px-2 font-medium text-muted-foreground">Date</th>
                <th className="text-right py-3 px-2 font-medium text-muted-foreground">Payment</th>
                <th className="text-right py-3 px-2 font-medium text-muted-foreground">Principal</th>
                <th className="text-right py-3 px-2 font-medium text-muted-foreground">Interest</th>
                <th className="text-right py-3 px-2 font-medium text-muted-foreground">Balance</th>
              </tr>
            </thead>
            <tbody>
              {currentEntries.map((entry) => (
                <tr
                  key={entry.paymentNumber}
                  className="border-b hover:bg-muted/50 transition-colors"
                >
                  <td className="py-3 px-2 text-muted-foreground">
                    {entry.paymentNumber}
                  </td>
                  <td className="py-3 px-2">
                    {format(entry.date, 'MMM yyyy')}
                  </td>
                  <td className="py-3 px-2 text-right">
                    {formatCurrencyPrecise(entry.payment)}
                  </td>
                  <td className="py-3 px-2 text-right text-green-600 dark:text-green-400">
                    {formatCurrencyPrecise(entry.principal)}
                  </td>
                  <td className="py-3 px-2 text-right text-amber-600 dark:text-amber-400">
                    {formatCurrencyPrecise(entry.interest)}
                  </td>
                  <td className="py-3 px-2 text-right font-medium">
                    {formatCurrencyPrecise(entry.remainingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="sm:hidden space-y-3">
          {currentEntries.map((entry) => (
            <div
              key={entry.paymentNumber}
              className="bg-muted/30 rounded-lg p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    {entry.paymentNumber}
                  </span>
                  <span className="font-medium">{format(entry.date, 'MMM yyyy')}</span>
                </div>
                <span className="font-bold">{formatCurrencyPrecise(entry.payment)}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Principal</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    {formatCurrencyPrecise(entry.principal)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Interest</span>
                  <span className="font-medium text-amber-600 dark:text-amber-400">
                    {formatCurrencyPrecise(entry.interest)}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground text-sm">Remaining Balance</span>
                  <span className="font-bold">{formatCurrencyPrecise(entry.remainingBalance)}</span>
                </div>
                {/* Progress bar showing principal vs interest ratio */}
                <div className="mt-2 h-1.5 bg-amber-200 dark:bg-amber-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 dark:bg-green-400 rounded-full transition-all"
                    style={{ width: `${(entry.principal / entry.payment) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-center text-sm text-muted-foreground">
          Showing payments {startIndex + 1}-{endIndex} of {schedule.length}
        </div>
      </CardContent>
    </>
  );
}
