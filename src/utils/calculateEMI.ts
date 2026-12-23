import type { LoanInputs, EMIResult } from '../types/loan'

export function calculateEMI({
    amount,
    annualInterestRate,
    tenureInMonths,
}: LoanInputs): EMIResult {
    if (annualInterestRate === 0) {
        return {
            monthlyEMI: amount / tenureInMonths,
            totalInterest: 0,
            totalRepayment: amount,
        }
    }

    const monthlyRate = annualInterestRate / (12 * 100)

    // const growthFactor = (1 + monthlyRate) ** tenureInMonths
    // Use the equivalent EMI formula to reduce precision
    // loss for very small positive interest rates.
    const denominator = -Math.expm1(
        -tenureInMonths * Math.log1p(monthlyRate)
    )

    const monthlyEMI = (amount * monthlyRate) / denominator

    const totalRepayment = monthlyEMI * tenureInMonths

    const totalInterest = totalRepayment - amount

    if (
        !Number.isFinite(monthlyEMI) ||
        !Number.isFinite(totalRepayment) ||
        !Number.isFinite(totalInterest)
    ) {
        throw new RangeError(
            'Unable to calculate EMI for the provided values.',
        )
    }
    return {
        monthlyEMI,
        totalInterest,
        totalRepayment,
    }
}