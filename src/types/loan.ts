export interface LoanFormData {
    amount: string
    annualInterestRate: string
    tenureInMonths: string
}

export interface LoanInputs {
    amount: number
    annualInterestRate: number
    tenureInMonths: number
}

export interface EMIResult {
    monthlyEMI: number
    totalInterest: number
    totalRepayment: number
}

export type ValidationErrors = Partial<
    Record<keyof LoanFormData, string>
>

export type ValidationResult =
    | {
        success: true
        data: LoanInputs
    }
    | {
        success: false
        errors: ValidationErrors
    }