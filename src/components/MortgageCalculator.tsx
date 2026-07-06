import React, { useState, useEffect } from 'react';
import { Calculator, Percent, Landmark, HelpCircle, FileSpreadsheet, ShieldAlert } from 'lucide-react';

interface MortgageCalculatorProps {
  initialPrice?: number;
}

export default function MortgageCalculator({ initialPrice = 32500000 }: MortgageCalculatorProps) {
  const [propertyPrice, setPropertyPrice] = useState<number>(initialPrice);
  const [downPayPercent, setDownPayPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(5.5);
  const [loanTerm, setLoanTerm] = useState<number>(30); // 15 or 30

  // Secondary variables
  const [propertyTaxRate, setPropertyTaxRate] = useState<number>(1.1); // Annual percentage
  const [annualInsurance, setAnnualInsurance] = useState<number>(120000); // flat value for mansions

  // Calculations state
  const [monthlyPayment, setMonthlyPayment] = useState<number>(0);
  const [principalAndInterest, setPrincipalAndInterest] = useState<number>(0);
  const [monthlyTax, setMonthlyTax] = useState<number>(0);
  const [monthlyInsurance, setMonthlyInsurance] = useState<number>(0);

  // Sync initial price if it changes
  useEffect(() => {
    setPropertyPrice(initialPrice);
  }, [initialPrice]);

  useEffect(() => {
    // Principal calculation
    const downPaymentAmount = (propertyPrice * downPayPercent) / 100;
    const loanAmount = propertyPrice - downPaymentAmount;

    // Monthly interest calculation
    const monthlyInterest = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    let pAndI = 0;
    if (monthlyInterest === 0) {
      pAndI = loanAmount / totalPayments;
    } else {
      pAndI =
        (loanAmount * (monthlyInterest * Math.pow(1 + monthlyInterest, totalPayments))) /
        (Math.pow(1 + monthlyInterest, totalPayments) - 1);
    }

    const calculatedTax = (propertyPrice * (propertyTaxRate / 100)) / 12;
    const calculatedIns = annualInsurance / 12;

    setPrincipalAndInterest(pAndI);
    setMonthlyTax(calculatedTax);
    setMonthlyInsurance(calculatedIns);
    setMonthlyPayment(pAndI + calculatedTax + calculatedIns);
  }, [propertyPrice, downPayPercent, interestRate, loanTerm, propertyTaxRate, annualInsurance]);

  const downPaymentAmount = (propertyPrice * downPayPercent) / 100;
  const loanAmount = propertyPrice - downPaymentAmount;

  // Formatting helpers
  const formatVal = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Percent of total payment for custom visual SVG
  const total = principalAndInterest + monthlyTax + monthlyInsurance;
  const pAndIPct = total > 0 ? (principalAndInterest / total) * 100 : 0;
  const taxPct = total > 0 ? (monthlyTax / total) * 100 : 0;
  const insPct = total > 0 ? (monthlyInsurance / total) * 100 : 0;

  // SVG parameters for donut chart
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffsetPI = circumference - (pAndIPct / 100) * circumference;
  const strokeDashoffsetTax = circumference - (taxPct / 100) * circumference;
  const strokeDashoffsetIns = circumference - (insPct / 100) * circumference;

  return (
    <div id="mortgage-calc-root" className="bg-[#080808] border border-gold-500/10 rounded-sm p-6 lg:p-8 space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-white/5 pb-6">
        <span className=" text-[12px] tracking-[0.3em] text-gold-400 uppercase flex items-center gap-2">
          <Landmark className="w-3.5 h-3.5 text-gold-400" />
          FINANCIAL LEVERAGE MODEL
        </span>
        <h3 className="text-3xl text-white mt-1">
          Debt Curation & Structuring
        </h3>
        <p className="text-[12px] text-gray-500 mt-1">
          Analyze carry costs and debt leverages for trophy portfolio assets. Vetted solutions for private clients.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Property Price */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[12px]  uppercase tracking-wider">
              <span className="text-gray-400">TROPHY VALUATION</span>
              <span className="text-gold-300 font-medium">{formatVal(propertyPrice)}</span>
            </div>
            <input
              type="range"
              min={5000000}
              max={150000000}
              step={100000}
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full accent-gold-500 bg-[#111] h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[11px]  text-gray-600">
              <span>$5,000,000</span>
              <span>$75,000,000</span>
              <span>$150,000,000</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Down Payment Percent */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[12px]  uppercase">
                <span className="text-gray-400">Down Payment</span>
                <span className="text-gold-300">
                  {downPayPercent}% ({formatVal(downPaymentAmount)})
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={downPayPercent}
                onChange={(e) => setDownPayPercent(Number(e.target.value))}
                className="w-full accent-gold-500 bg-[#111] h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Interest Rate */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[12px]  uppercase">
                <span className="text-gray-400">INTEREST RATE</span>
                <span className="text-gold-300">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={2.0}
                max={9.0}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-gold-500 bg-[#111] h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {/* Loan Term Selection */}
            <div className="space-y-2">
              <label className="block text-[12px]  uppercase text-gray-500">
                DEBT MATURITY
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[15, 30].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setLoanTerm(term)}
                    className={`py-2 px-3 text-[12px]  rounded-sm border focus:outline-none cursor-pointer ${
                      loanTerm === term
                        ? 'border-gold-400 bg-gold-500/10 text-gold-300'
                        : 'border-white/5 bg-black/40 text-gray-400'
                    }`}
                  >
                    {term} Years
                  </button>
                ))}
              </div>
            </div>

            {/* Tax Rate Flat */}
            <div className="space-y-2">
              <label className="block text-[12px]  uppercase text-gray-500">
                EST. TAX RATE
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.1"
                  value={propertyTaxRate}
                  onChange={(e) => setPropertyTaxRate(Number(e.target.value))}
                  className="w-full bg-[#0d0d0d] border border-white/5 focus:border-gold-500 text-[12px]  py-2.5 px-3 rounded-sm text-gold-300 focus:outline-none"
                />
                <Percent className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-600" />
              </div>
            </div>

            {/* Flat annual insurance */}
            <div className="space-y-2">
              <label className="block text-[12px]  uppercase text-gray-500">
                ANNUAL CARRY INS.
              </label>
              <input
                type="number"
                step="1000"
                value={annualInsurance}
                onChange={(e) => setAnnualInsurance(Number(e.target.value))}
                className="w-full bg-[#0d0d0d] border border-white/5 focus:border-gold-500 text-[12px]  py-2.5 px-3 rounded-sm text-gold-300 focus:outline-none"
              />
            </div>
          </div>

          {/* Premium Advisory Alert */}
          {propertyPrice >= 30000000 && (
            <div className="border border-gold-400/20 bg-gold-950/10 p-4 rounded-sm flex gap-3 text-[12px] text-gold-300">
              <ShieldAlert className="w-5 h-5 shrink-0 text-gold-400 animate-pulse" />
              <div className="space-y-1">
                <p className=" uppercase tracking-wider text-gold-400 font-semibold">
                  SOVEREIGN BALLOON ELIGIBLE
                </p>
                <p className="text-gray-400 leading-relaxed font-sans">
                  Assets over $30M qualify for our Private Treasury Liquidity network. Acquire utilizing custom debt collateral structures without impacting personal stock portfolios.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Output Column (5 Cols) */}
        <div className="lg:col-span-5 bg-black/60 border border-white/5 p-6 rounded-sm flex flex-col justify-between space-y-6">
          {/* Estimated monthly payment large layout */}
          <div className="text-center space-y-2">
            <span className=" text-[11px] tracking-[0.3em] text-gray-500 uppercase">
              ESTIMATED MONTHLY SERVICE
            </span>
            <h4 className="text-4xl lg:text-5xl text-gold-300 tracking-tight font-light">
              {formatVal(monthlyPayment)}
            </h4>
            <p className="text-[12px]  text-gray-500">
              Based on {loanTerm}-year maturity structured schedule
            </p>
          </div>

          {/* Donut Chart Visual */}
          <div className="flex justify-center py-2 relative">
            <svg width="150" height="150" viewBox="0 0 150 150" className="transform -rotate-90">
              {/* Back track circle */}
              <circle cx="75" cy="75" r={radius} fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="10" />

              {/* Principal & Interest Arc */}
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke="#c49137"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffsetPI}
                strokeLinecap="round"
              />

              {/* Tax Arc (offset placeholder) */}
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke="#8c5e21"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffsetTax + strokeDashoffsetPI}
                strokeLinecap="round"
                className="opacity-75"
              />

              {/* Insurance Arc */}
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke="#dec17c"
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffsetIns + strokeDashoffsetTax + strokeDashoffsetPI}
                strokeLinecap="round"
                className="opacity-90"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className=" text-[12px] text-gray-500 uppercase">Principal</span>
              <span className=" text-sm text-white font-medium">
                {Math.round(pAndIPct)}%
              </span>
            </div>
          </div>

          {/* Cost breakdown lists */}
          <div className="space-y-3 pt-2">
            {/* Principal & Interest */}
            <div className="flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-gold-500" />
                <span className="text-gray-400 font-sans">Principal & Interest</span>
              </div>
              <span className=" text-white font-medium">{formatVal(principalAndInterest)}</span>
            </div>

            {/* Taxes */}
            <div className="flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-gold-700" />
                <span className="text-gray-400 font-sans">Monthly Escrow Property Tax</span>
              </div>
              <span className=" text-white font-medium">{formatVal(monthlyTax)}</span>
            </div>

            {/* Insurance */}
            <div className="flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-gold-300" />
                <span className="text-gray-400 font-sans">Monthly Premium Insurance</span>
              </div>
              <span className=" text-white font-medium">{formatVal(monthlyInsurance)}</span>
            </div>

            <div className="h-[1.5px] bg-white/5" />

            {/* Loan Principal Amount */}
            <div className="flex justify-between items-center text-[12px]  text-gray-500">
              <span>FINANCED PRINCIPAL AMOUNT</span>
              <span>{formatVal(loanAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
