import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatCurrencyPrecise } from '@/lib/calculations';
import { format } from 'date-fns';
import type { AmortizationEntry } from '@/types/mortgage';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AmortizationTableProps {
  schedule: AmortizationEntry[];
}

const ITEMS_PER_PAGE = 12;

export function AmortizationTable({ schedule }: AmortizationTableProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(schedule.length / ITEMS_PER_PAGE);

  const startIndex = currentPage * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentEntries = schedule.slice(startIndex, endIndex);

  const startYear = Math.floor(startIndex / 12) + 1;
  const endYear = Math.ceil(endIndex / 12);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Amortization Schedule</CardTitle>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground min-w-[100px] text-center">
            Year {startYear} - {endYear}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
            disabled={currentPage >= totalPages - 1}
            aria-label="Next page"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto -mx-6 px-6">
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
                  <td className="py-3 px-2 text-right text-green-600">
                    {formatCurrencyPrecise(entry.principal)}
                  </td>
                  <td className="py-3 px-2 text-right text-amber-600">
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

        <div className="mt-4 text-center text-sm text-muted-foreground">
          Page {currentPage + 1} of {totalPages} ({schedule.length} payments total)
        </div>
      </CardContent>
    </Card>
  );
}
