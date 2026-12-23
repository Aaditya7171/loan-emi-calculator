import { describe, expect, it } from 'vitest'
import { validateInputs } from './validateInputs'
import type { LoanFormData } from '../types/loan'

const validInput: LoanFormData = {
    amount: '500000',
    annualInterestRate: '10',
    tenureInMonths: '60',
}

describe('validateInputs', () => {

    it.each([
        ['amount', '0'],
        ['amount', 'Infinity'],
        ['amount', 'abc'],
        ['annualInterestRate', '-5'],
        ['annualInterestRate', 'Infinity'],
        ['tenureInMonths', '0'],
        ['tenureInMonths', '-12'],
        ['tenureInMonths', '12.5'],
    ] as const)(
        'rejects invalid %s value: %s',
        (field, value) => {
            const result = validateInputs({
                ...validInput,
                [field]: value,
            })

            expect(result.success).toBe(false)

            if (!result.success) {
                expect(result.errors[field]).toBeDefined()
            }
        }
    )
})