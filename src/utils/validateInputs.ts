import type {
    LoanFormData,
    ValidationErrors,
    ValidationResult,
} from '../types/loan'

export function validateInputs(
    formData: LoanFormData
): ValidationResult {

    const errors: ValidationErrors = {}

    const amount = Number(formData.amount)

    const annualInterestRate = Number(
        formData.annualInterestRate
    )

    const tenureInMonths = Number(
        formData.tenureInMonths
    )

    if (!formData.amount.trim()) {
        errors.amount = 'Loan amount is required'
    } else if (!Number.isFinite(amount)) {
        errors.amount = 'Enter a valid loan amount'
    } else if (amount <= 0) {
        errors.amount = 'Loan amount must be greater than zero'
    }

    if (!formData.annualInterestRate.trim()) {
        errors.annualInterestRate = 'Interest rate is required'
    } else if (!Number.isFinite(annualInterestRate)) {
        errors.annualInterestRate = 'Enter a valid interest rate'
    } else if (annualInterestRate < 0) {
        errors.annualInterestRate = 'Interest rate cannot be negative'
    }

    if (!formData.tenureInMonths.trim()) {
        errors.tenureInMonths = 'Loan tenure is required'
    } else if (!Number.isFinite(tenureInMonths)) {
        errors.tenureInMonths = 'Enter a valid tenure'
    } else if (tenureInMonths <= 0) {
        errors.tenureInMonths = 'Tenure must be greater than zero'
    } else if (!Number.isSafeInteger(tenureInMonths)) {
        errors.tenureInMonths = 'Tenure must be a valid whole number'
    }

    if (Object.keys(errors).length > 0) {
        return {
            success: false,
            errors,
        }
    }

    return {
        success: true,
        data: {
            amount,
            annualInterestRate,
            tenureInMonths,
        },
    }
}