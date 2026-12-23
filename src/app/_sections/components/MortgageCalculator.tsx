"use client";

import * as React from "react";
import {
  ArrowRight,
  Calculator,
  Home,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  yearlyIncome: z
    .string()
    .min(1, "Enter your yearly income")
    .refine((v) => !Number.isNaN(Number.parseFloat(v)) && Number.parseFloat(v) > 0, {
      message: "Must be greater than £0",
    }),
  monthlyExpenses: z
    .string()
    .min(1, "Enter 0 if none")
    .refine((v) => !Number.isNaN(Number.parseFloat(v)) && Number.parseFloat(v) >= 0, {
      message: "Must be £0 or more",
    }),
  dependents: z
    .string()
    .min(1, "Enter 0 if none")
    .refine((v) => !Number.isNaN(Number.parseInt(v, 10)) && Number.parseInt(v, 10) >= 0, {
      message: "Must be 0 or more",
    }),
  depositAmount: z
    .string()
    .min(1, "Enter your deposit")
    .refine((v) => !Number.isNaN(Number.parseFloat(v)) && Number.parseFloat(v) >= 0, {
      message: "Must be £0 or more",
    }),
});

type CalculatorFormValues = z.infer<typeof formSchema>;

type CalculationResults = {
  maxBorrowingAmount: number;
  totalPropertyValue: number;
  estimatedMonthlyPayment: number;
  loanToValue: number;
};

/**
 * Pure borrowing calculation preserving the exact DSG affordability & stress-test model.
 */
function calculateMortgageEstimate(
  values: CalculatorFormValues,
  isJoint: boolean
): CalculationResults {
  const yearlyIncome = Number.parseFloat(values.yearlyIncome);
  const monthlyExpenses = Number.parseFloat(values.monthlyExpenses);
  const dependents = Number.parseInt(values.dependents, 10);
  const deposit = Number.parseFloat(values.depositAmount);

  let maxBorrowingAmount = 0;
  const interestRate = 0.035;
  const loanTermYears = 25;
  const monthlyInterestRate = interestRate / 12;
  const numberOfPayments = loanTermYears * 12;

  if (isJoint) {
    const incomePerPerson = yearlyIncome / 2;
    const baseMultiplier = 4.75;
    let multiplier1 = baseMultiplier;
    let multiplier2 = baseMultiplier;

    multiplier1 -= dependents > 0 ? 0.1 : 0;
    multiplier2 -= dependents > 1 ? 0.1 : 0;

    const stressRate = 0.065;
    const stressedMonthlyRate = stressRate / 12;

    const stressedPayment1 =
      (incomePerPerson *
        multiplier1 *
        stressedMonthlyRate *
        Math.pow(1 + stressedMonthlyRate, numberOfPayments)) /
      (Math.pow(1 + stressedMonthlyRate, numberOfPayments) - 1);
    const stressedPayment2 =
      (incomePerPerson *
        multiplier2 *
        stressedMonthlyRate *
        Math.pow(1 + stressedMonthlyRate, numberOfPayments)) /
      (Math.pow(1 + stressedMonthlyRate, numberOfPayments) - 1);

    const totalStressedPayment = stressedPayment1 + stressedPayment2;
    const affordableMonthlyUnderStress =
      (yearlyIncome * 0.38) / 12 - monthlyExpenses * 0.75;

    if (
      totalStressedPayment >
      affordableMonthlyUnderStress * 12 * loanTermYears
    ) {
      const adjustedTotalBorrow =
        (affordableMonthlyUnderStress *
          12 *
          loanTermYears *
          stressedMonthlyRate *
          Math.pow(1 + stressedMonthlyRate, numberOfPayments)) /
        (Math.pow(1 + stressedMonthlyRate, numberOfPayments) - 1);
      maxBorrowingAmount = adjustedTotalBorrow;
    } else {
      maxBorrowingAmount = incomePerPerson * (multiplier1 + multiplier2);
    }
    maxBorrowingAmount = Math.min(maxBorrowingAmount, yearlyIncome * 5.5);
    maxBorrowingAmount = Math.max(maxBorrowingAmount, yearlyIncome * 3.5);
  } else {
    let incomeMultiplier = 5.0;
    incomeMultiplier -= dependents * 0.08;
    incomeMultiplier = Math.max(incomeMultiplier, 4.0);

    const annualExpensesImpact = monthlyExpenses * 12;
    const affordabilityReduction = annualExpensesImpact * 0.75;

    maxBorrowingAmount =
      yearlyIncome * incomeMultiplier - affordabilityReduction;
    maxBorrowingAmount *= 0.97;

    const stressRate = 0.065;
    const stressedMonthlyRate = stressRate / 12;
    const stressedPayment =
      (maxBorrowingAmount *
        stressedMonthlyRate *
        Math.pow(1 + stressedMonthlyRate, numberOfPayments)) /
      (Math.pow(1 + stressedMonthlyRate, numberOfPayments) - 1);

    const disposableIncome = (yearlyIncome * 0.36) / 12 - monthlyExpenses;
    if (stressedPayment > disposableIncome) {
      maxBorrowingAmount =
        (disposableIncome *
          (Math.pow(1 + stressedMonthlyRate, numberOfPayments) - 1)) /
        (stressedMonthlyRate *
          Math.pow(1 + stressedMonthlyRate, numberOfPayments));
    }

    maxBorrowingAmount = Math.max(maxBorrowingAmount, yearlyIncome * 3.5);
  }

  const totalPropertyValue = maxBorrowingAmount + deposit;

  const estimatedMonthlyPayment =
    maxBorrowingAmount > 0
      ? (maxBorrowingAmount *
          monthlyInterestRate *
          Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1)
      : 0;

  const loanToValue =
    totalPropertyValue > 0
      ? (maxBorrowingAmount / totalPropertyValue) * 100
      : 0;

  return {
    maxBorrowingAmount,
    totalPropertyValue,
    estimatedMonthlyPayment,
    loanToValue,
  };
}

function formatGBP(amount: number): string {
  return `£${Math.round(amount).toLocaleString("en-GB")}`;
}

export default function MortgageCalculator({
  className,
}: {
  className?: string;
}) {
  const [isJoint, setIsJoint] = React.useState(false);
  const [results, setResults] = React.useState<CalculationResults | null>(null);
  const resultsRef = React.useRef<HTMLDivElement | null>(null);

  const form = useForm<CalculatorFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      yearlyIncome: "",
      monthlyExpenses: "0",
      dependents: "0",
      depositAmount: "",
    },
  });

  const watchedValues = form.watch();

  // Once the user has calculated once, keep the estimate updated live as they adjust numbers or switch Individual/Joint
  React.useEffect(() => {
    if (!results) return;
    const parsed = formSchema.safeParse(watchedValues);
    if (parsed.success) {
      setResults(calculateMortgageEstimate(parsed.data, isJoint));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchedValues.yearlyIncome,
    watchedValues.monthlyExpenses,
    watchedValues.dependents,
    watchedValues.depositAmount,
    isJoint,
  ]);

  function onSubmit(values: CalculatorFormValues) {
    const nextResults = calculateMortgageEstimate(values, isJoint);
    setResults(nextResults);

    // On smaller viewports where the results panel sits below the form, smoothly bring it into view
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      });
    }
  }

  function handleReset() {
    form.reset({
      yearlyIncome: "",
      monthlyExpenses: "0",
      dependents: "0",
      depositAmount: "",
    });
    setResults(null);
  }

  function stepDependents(delta: number) {
    const current = Number.parseInt(form.getValues("dependents") || "0", 10);
    const next = Math.max(0, (Number.isNaN(current) ? 0 : current) + delta);
    form.setValue("dependents", String(next), { shouldValidate: true });
  }

  const ltvPercent = results
    ? Math.min(100, Math.max(0, Math.round(results.loanToValue)))
    : 0;
  const depositPercent = results ? Math.max(0, 100 - ltvPercent) : 0;

  return (
    <motion.section
      aria-label="Residential Mortgage Calculator"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn(
        "relative z-20 w-full max-w-5xl mx-auto rounded-2xl bg-white text-black border border-gray-200/90 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.28)] overflow-hidden font-sans",
        className
      )}
    >
      {/* Signature brand top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#F49FB7] via-[#f281a4] to-[#F49FB7]" />

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Input Panel */}
        <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between">
          <div>
            {/* Header & Segmented Application Type Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#d96090] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Instant Estimate
                </p>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#1e1e1e] leading-tight">
                  How much could you borrow?
                </h2>
              </div>

              {/* Segmented Pill Toggle */}
              <div
                role="group"
                aria-label="Application type"
                className="grid grid-cols-2 p-1 rounded-full bg-gray-100 border border-gray-200/80 w-full sm:w-auto shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setIsJoint(false)}
                  aria-pressed={!isJoint}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all",
                    !isJoint
                      ? "bg-[#1e1e1e] text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  <User className="w-3.5 h-3.5" />
                  Individual
                </button>
                <button
                  type="button"
                  onClick={() => setIsJoint(true)}
                  aria-pressed={isJoint}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all",
                    isJoint
                      ? "bg-[#1e1e1e] text-white shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  )}
                >
                  <Users className="w-3.5 h-3.5" />
                  Joint
                </button>
              </div>
            </div>

            <Form {...form}>
              <form
                id="mortgage-calculator-form"
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Yearly Income */}
                  <FormField
                    control={form.control}
                    name="yearlyIncome"
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <FormLabel className="text-sm font-medium text-gray-900">
                            {isJoint ? "Combined Yearly Income" : "Yearly Income"}
                          </FormLabel>
                          <span className="text-[11px] text-gray-500">
                            before tax
                          </span>
                        </div>
                        <FormControl>
                          <div className="flex items-center rounded-xl bg-gray-50 border border-gray-200 focus-within:border-[#F49FB7] focus-within:ring-2 focus-within:ring-[#F49FB7]/25 focus-within:bg-white transition-all h-12 px-3.5">
                            <span className="text-gray-500 font-semibold mr-2 select-none">
                              £
                            </span>
                            <Input
                              type="number"
                              inputMode="decimal"
                              min="0"
                              placeholder={isJoint ? "75000" : "45000"}
                              className="border-0 bg-transparent shadow-none p-0 h-full text-base font-medium text-gray-900 placeholder:text-gray-400 focus-visible:ring-0"
                              {...field}
                            />
                            <span className="text-xs text-gray-400 ml-2 shrink-0 select-none">
                              / yr
                            </span>
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  {/* Deposit */}
                  <FormField
                    control={form.control}
                    name="depositAmount"
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <FormLabel className="text-sm font-medium text-gray-900">
                            Deposit Amount
                          </FormLabel>
                          <span className="text-[11px] text-gray-500">
                            savings or equity
                          </span>
                        </div>
                        <FormControl>
                          <div className="flex items-center rounded-xl bg-gray-50 border border-gray-200 focus-within:border-[#F49FB7] focus-within:ring-2 focus-within:ring-[#F49FB7]/25 focus-within:bg-white transition-all h-12 px-3.5">
                            <span className="text-gray-500 font-semibold mr-2 select-none">
                              £
                            </span>
                            <Input
                              type="number"
                              inputMode="decimal"
                              min="0"
                              placeholder="25000"
                              className="border-0 bg-transparent shadow-none p-0 h-full text-base font-medium text-gray-900 placeholder:text-gray-400 focus-visible:ring-0"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  {/* Monthly Credit Commitments */}
                  <FormField
                    control={form.control}
                    name="monthlyExpenses"
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <FormLabel className="text-sm font-medium text-gray-900">
                            Credit Commitments
                          </FormLabel>
                          <span className="text-[11px] text-gray-500">
                            loans, cards, car
                          </span>
                        </div>
                        <FormControl>
                          <div className="flex items-center rounded-xl bg-gray-50 border border-gray-200 focus-within:border-[#F49FB7] focus-within:ring-2 focus-within:ring-[#F49FB7]/25 focus-within:bg-white transition-all h-12 px-3.5">
                            <span className="text-gray-500 font-semibold mr-2 select-none">
                              £
                            </span>
                            <Input
                              type="number"
                              inputMode="decimal"
                              min="0"
                              placeholder="0"
                              className="border-0 bg-transparent shadow-none p-0 h-full text-base font-medium text-gray-900 placeholder:text-gray-400 focus-visible:ring-0"
                              {...field}
                            />
                            <span className="text-xs text-gray-400 ml-2 shrink-0 select-none">
                              / mo
                            </span>
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />

                  {/* Dependants with tactile stepper */}
                  <FormField
                    control={form.control}
                    name="dependents"
                    render={({ field }) => (
                      <FormItem className="space-y-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <FormLabel className="text-sm font-medium text-gray-900">
                            Dependants
                          </FormLabel>
                          <span className="text-[11px] text-gray-500">
                            children or others
                          </span>
                        </div>
                        <FormControl>
                          <div className="flex items-center justify-between rounded-xl bg-gray-50 border border-gray-200 focus-within:border-[#F49FB7] focus-within:ring-2 focus-within:ring-[#F49FB7]/25 focus-within:bg-white transition-all h-12 px-2">
                            <button
                              type="button"
                              aria-label="Decrease dependants"
                              onClick={() => stepDependents(-1)}
                              className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200/80 active:scale-95 transition"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <Input
                              type="number"
                              inputMode="numeric"
                              min="0"
                              className="border-0 bg-transparent shadow-none p-0 h-full text-center text-base font-medium text-gray-900 focus-visible:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                              {...field}
                            />
                            <button
                              type="button"
                              aria-label="Increase dependants"
                              onClick={() => stepDependents(1)}
                              className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200/80 active:scale-95 transition"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage className="text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Action Row */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                  <Button
                    type="submit"
                    className="h-12 px-6 rounded-xl bg-[#F49FB7] hover:bg-[#ef89a6] text-[#1e1e1e] font-semibold text-base shadow-sm transition-all flex-1 sm:flex-initial"
                  >
                    <Calculator className="w-4 h-4" />
                    {results ? "Recalculate Estimate" : "Calculate Estimate"}
                  </Button>

                  {results ? (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-900 py-2 px-3 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  ) : (
                    <p className="text-xs text-gray-500 text-center sm:text-right">
                      No credit check • Instant result
                    </p>
                  )}
                </div>
              </form>
            </Form>
          </div>
        </div>

        {/* Right: Editorial Dark Summary / Results Panel */}
        <div
          ref={resultsRef}
          className="lg:col-span-5 relative bg-[#1e1e1e] text-white p-5 sm:p-7 flex flex-col justify-between overflow-hidden"
        >
          {/* Ambient brand glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#F49FB7]/15 blur-3xl"
          />

          <AnimatePresence mode="wait">
            {results ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 flex flex-col justify-between h-full gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F49FB7]">
                      Estimated Max Borrowing
                    </p>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/10 text-white/80">
                      {isJoint ? "Joint" : "Individual"}
                    </span>
                  </div>

                  <p className="text-4xl sm:text-5xl font-serif text-white tracking-tight leading-none my-2 tabular-nums">
                    {formatGBP(results.maxBorrowingAmount)}
                  </p>

                  {/* 3-stat breakdown */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-2.5 mt-5">
                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 sm:p-3 min-w-0">
                      <p className="text-[11px] text-white/60 mb-1 truncate">
                        Max Property
                      </p>
                      <p className="text-[13px] sm:text-base font-semibold text-white tabular-nums truncate">
                        {formatGBP(results.totalPropertyValue)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 sm:p-3 min-w-0">
                      <p className="text-[11px] text-white/60 mb-1 truncate">
                        Est. Monthly
                      </p>
                      <p className="text-[13px] sm:text-base font-semibold text-white tabular-nums truncate">
                        {formatGBP(results.estimatedMonthlyPayment)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 sm:p-3 min-w-0">
                      <p className="text-[11px] text-white/60 mb-1 truncate">
                        Loan-to-Value
                      </p>
                      <p className="text-[13px] sm:text-base font-semibold text-[#F49FB7] tabular-nums truncate">
                        {ltvPercent}%
                      </p>
                    </div>
                  </div>

                  {/* Visual LTV / Deposit Bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-[11px] text-white/70">
                      <span>Mortgage ({ltvPercent}%)</span>
                      <span>Deposit ({depositPercent}%)</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden flex">
                      <div
                        className="h-full bg-[#F49FB7] transition-all duration-300"
                        style={{ width: `${ltvPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-white/10">
                  <Button
                    asChild
                    className="w-full h-11 rounded-xl bg-[#F49FB7] hover:bg-[#f6b1c5] text-[#1e1e1e] font-semibold text-sm sm:text-base transition-all"
                  >
                    <Link href="/contact">
                      Discuss This Estimate with David
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                  <p className="text-[11px] text-white/55 leading-relaxed">
                    Illustrative estimate based on a 25-year term at 3.5%. Not a
                    mortgage offer or financial advice.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative z-10 flex flex-col justify-between h-full gap-6"
              >
                <div className="space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F49FB7]/15 border border-[#F49FB7]/30 text-[#F49FB7]">
                    <Home className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-serif text-white leading-snug">
                      Your personalised borrowing summary
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      Enter your income and deposit to instantly see your
                      estimated borrowing limit, property budget, LTV ratio, and
                      monthly repayments.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
                  <div>
                    <p className="text-[11px] text-white/50">Lenders</p>
                    <p className="text-sm font-semibold text-[#F49FB7]">50+</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/50">Products</p>
                    <p className="text-sm font-semibold text-[#F49FB7]">
                      10,000+
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-white/50">Initial Chat</p>
                    <p className="text-sm font-semibold text-[#F49FB7]">Free</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
