"use client";
import * as React from "react";
import { Calculator, LucideMessageCircle } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const MotionButton = motion.create(Button);

const formSchema = z.object({
  yearlyIncome: z.string().min(1, "Required"),
  monthlyExpenses: z.string().min(1, "Required"),
  dependents: z.string().min(1, "Required"),
  depositAmount: z.string().min(1, "Required"),
});

export default function MortgageCalculator({
  className,
}: {
  className?: string;
}) {
  const [isJoint, setIsJoint] = React.useState(false);
  const [calculationResults, setCalculationResults] = React.useState({
    maxBorrowingAmount: 0,
    totalPropertyValue: 0,
    estimatedMonthlyPayment: 0,
    loanToValue: 0,
  });
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      yearlyIncome: "",
      monthlyExpenses: "",
      dependents: "",
      depositAmount: "",
    },
  });

  function calculateBorrowingAmount(values: z.infer<typeof formSchema>) {
    const yearlyIncome = Number.parseFloat(values.yearlyIncome);
    const monthlyExpenses = Number.parseFloat(values.monthlyExpenses);
    const dependents = Number.parseInt(values.dependents);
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

    setCalculationResults({
      maxBorrowingAmount,
      totalPropertyValue,
      estimatedMonthlyPayment,
      loanToValue,
    });
    setIsDialogOpen(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={cn(
        "relative z-20 w-full max-w-4xl mx-auto bg-white text-black rounded-xl border border-gray-200 shadow-xl p-5 sm:p-6 font-sans",
        className
      )}
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1">
            Residential Mortgage Calculator
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Enter your <span className="font-semibold text-gray-800">yearly income</span>,{" "}
            <span className="font-semibold text-gray-800">
              monthly credit commitments
            </span>{" "}
            (e.g. £50 card payment),{" "}
            <span className="font-semibold text-gray-800">dependants</span> and{" "}
            <span className="font-semibold text-gray-800">total deposit</span> for an
            estimate of what you could borrow.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 pt-1">
          <span
            className={cn(
              "text-sm font-semibold transition-colors",
              !isJoint ? "text-gray-900" : "text-gray-400"
            )}
          >
            Individual
          </span>
          <Switch
            checked={isJoint}
            onCheckedChange={setIsJoint}
            aria-label="Toggle between individual and joint application"
            className="data-[state=checked]:bg-[#F49FB7]"
          />
          <span
            className={cn(
              "text-sm font-semibold transition-colors",
              isJoint ? "text-gray-900" : "text-gray-400"
            )}
          >
            Joint
          </span>
        </div>
      </div>

      <Form {...form}>
        <form
          id="mortgage-form"
          onSubmit={form.handleSubmit(calculateBorrowingAmount)}
          className="space-y-4"
        >
          <div className="grid gap-3.5 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <FormField
              control={form.control}
              name="yearlyIncome"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-800">
                    {isJoint ? "Joint Income" : "Yearly Income"}{" "}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                        £
                      </span>
                      <Input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        className="pl-7 h-11 sm:h-10 text-base sm:text-sm"
                        placeholder="45000"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="monthlyExpenses"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-800">
                    Credit Commitments{" "}
                    <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                        £
                      </span>
                      <Input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        className="pl-7 h-11 sm:h-10 text-base sm:text-sm"
                        placeholder="0"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="dependents"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-800">
                    Dependants <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      inputMode="numeric"
                      min="0"
                      className="h-11 sm:h-10 text-base sm:text-sm"
                      placeholder="0"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="depositAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-800">
                    Deposit <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                        £
                      </span>
                      <Input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        className="pl-7 h-11 sm:h-10 text-base sm:text-sm"
                        placeholder="25000"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end pt-1">
            <MotionButton
              type="submit"
              className="bg-[#F49FB7] text-white hover:bg-[#f281a4] transition text-base sm:text-sm font-sans px-6 w-full sm:w-auto h-11"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Calculator className="h-4 w-4" />
              Calculate Borrowing Estimate
            </MotionButton>
          </div>
        </form>
      </Form>

      <AnimatePresence>
        {isDialogOpen && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-[480px] w-[calc(100vw-2rem)] max-h-[90vh] z-[1050] rounded-xl overflow-hidden p-0 bg-[#1e1e1e] text-white border border-[#F49FB7] flex flex-col font-sans">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.25 }}
                className="bg-gradient-to-r from-[#F49FB7] to-[#F49FB7]/80 p-5 pt-8 sm:p-6"
              >
                <DialogHeader className="mb-2 text-left">
                  <DialogTitle className="font-serif text-2xl text-[#1e1e1e]">
                    Your Mortgage Estimate
                  </DialogTitle>
                </DialogHeader>
                <div>
                  <p className="text-3xl sm:text-4xl font-bold text-[#1e1e1e] font-serif">
                    £
                    {calculationResults.maxBorrowingAmount?.toLocaleString(
                      "en-GB",
                      { maximumFractionDigits: 0 }
                    )}
                  </p>
                  <p className="text-sm text-[#1e1e1e]/80">
                    Estimated maximum borrowing amount
                  </p>
                </div>
              </motion.div>
              <div className="p-5 overflow-y-auto flex-grow">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-[#F49FB7]/10 border border-[#F49FB7]/30 rounded-lg p-3">
                    <h4 className="font-serif text-sm text-[#F49FB7] mb-1">
                      Property Value
                    </h4>
                    <p className="text-white text-base font-medium">
                      £
                      {calculationResults.totalPropertyValue?.toLocaleString(
                        "en-GB",
                        { maximumFractionDigits: 0 }
                      )}
                    </p>
                  </div>
                  <div className="bg-[#F49FB7]/10 border border-[#F49FB7]/30 rounded-lg p-3">
                    <h4 className="font-serif text-sm text-[#F49FB7] mb-1">
                      Monthly Payment
                    </h4>
                    <p className="text-white text-base font-medium">
                      £
                      {calculationResults.estimatedMonthlyPayment?.toLocaleString(
                        "en-GB",
                        { maximumFractionDigits: 0 }
                      )}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-300 mb-3 leading-relaxed">
                  This calculation is based on a 25-year mortgage term with an
                  estimated interest rate of 3.5%.
                </p>
                <p className="text-xs text-gray-300 leading-relaxed">
                  <strong className="text-[#F49FB7]">Important:</strong> This
                  calculation is not a guarantee of a mortgage offer and does
                  not constitute financial advice.
                </p>
              </div>
              <DialogFooter className="bg-[#1e1e1e] px-5 py-4 border-t border-[#F49FB7]/20 mt-auto flex flex-col sm:flex-row gap-2.5">
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="border-[#F49FB7] text-[#F49FB7] hover:bg-[#F49FB7]/10 hover:text-[#F49FB7] w-full h-11 order-2 sm:order-1"
                >
                  Close
                </Button>
                <Button
                  asChild
                  variant="default"
                  className="bg-[#F49FB7] text-white hover:bg-[#f281a4] w-full h-11 order-1 sm:order-2"
                >
                  <Link href="/contact" onClick={() => setIsDialogOpen(false)}>
                    <LucideMessageCircle className="h-4 w-4 mr-1" />
                    Chat with David
                  </Link>
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
