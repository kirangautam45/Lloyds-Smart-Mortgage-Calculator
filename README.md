# Mortgage Calculator

A modern, accessible mortgage calculator built with React, TypeScript, and Tailwind CSS.

## Features

- **Real-time Calculations** - Monthly payments update instantly as you adjust inputs
- **Comprehensive Inputs** - Home price, down payment, interest rate, loan term
- **Additional Costs** - Property tax, home insurance, PMI, HOA fees
- **Visual Breakdowns** - Donut chart showing payment distribution
- **Amortization Schedule** - Full payment schedule with charts and tables
- **Responsive Design** - Works on mobile, tablet, and desktop
- **Accessible** - ARIA labels, keyboard navigation, screen reader support

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling
- **Recharts** - Charts and visualizations
- **react-number-format** - Formatted currency inputs
- **date-fns** - Date formatting

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/kirangautam45/Lloyds-Smart-Mortgage-Calculator.git
cd Lloyds-Smart-Mortgage-Calculator

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
pnpm run build
pnpm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/                        # Base UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── separator.tsx
│   │   ├── slider.tsx
│   │   ├── tabs.tsx
│   │   └── tooltip.tsx
│   └── calculator/                # Mortgage calculator components
│       ├── MortgageCalculator.tsx # Main container
│       ├── CoreInputs.tsx         # Primary inputs
│       ├── AdditionalCosts.tsx    # Secondary inputs
│       ├── PaymentSummary.tsx     # Results display
│       ├── PaymentChart.tsx       # Donut chart
│       ├── AmortizationChart.tsx  # Area chart
│       ├── AmortizationTable.tsx  # Payment schedule
│       ├── CurrencyInput.tsx      # Formatted currency input
│       ├── PercentageInput.tsx    # Formatted percentage input
│       └── TooltipLabel.tsx       # Label with info tooltip
├── hooks/
│   └── useMortgageCalculator.ts   # Core calculation logic
├── lib/
│   ├── calculations.ts            # Mortgage math functions
│   ├── constants.ts               # Default values and tooltips
│   └── utils.ts                   # Utility functions
├── types/
│   └── mortgage.ts                # TypeScript interfaces
├── App.tsx
├── main.tsx
└── index.css                      # Tailwind theme configuration
```

## Calculator Inputs

| Input | Range | Default |
|-------|-------|---------|
| Home Price | £0 - £10,000,000 | £400,000 |
| Down Payment | 0% - 100% | 20% |
| Interest Rate | 0% - 20% | 6.5% |
| Loan Term | 10, 15, 20, 30 years | 30 years |
| Property Tax | £0 - £100,000/year | £4,800 |
| Home Insurance | £0 - £50,000/year | £1,800 |
| PMI Rate | 0% - 5% | 0.5% |
| HOA Fees | £0 - £50,000/year | £0 |

## Calculation Formula

Monthly payment is calculated using the standard amortization formula:

```
M = P × [r(1+r)^n] / [(1+r)^n - 1]

Where:
M = Monthly payment
P = Principal (loan amount)
r = Monthly interest rate (annual rate / 12)
n = Total number of payments (years × 12)
```

## Screenshots

### Desktop View
- Two-column layout with inputs on the left and sticky payment summary on the right
- Tabbed interface for charts and amortization schedule below

### Mobile View
- Single column layout
- Stacked cards for easy scrolling

## License

MIT
