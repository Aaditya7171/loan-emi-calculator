import { describe, expect, it } from 'vitest'
import { calculateEMI } from './calculateEMI'

describe('calculateEMI', () => {
    it('handles decimal interest rates', () => {
        const result = calculateEMI({
            amount: 500000,
            annualInterestRate: 8.5,
            tenureInMonths: 60,
        })

        expect(result.monthlyEMI).toBeCloseTo(10258.27, 2)
        expect(result.totalInterest).toBeCloseTo(115495.94, 2)
        expect(result.totalRepayment).toBeCloseTo(615495.94, 2)
    })
    it('calculates EMI for a standard loan', () => {
        const result = calculateEMI({
            amount: 500000,
            annualInterestRate: 10,
            tenureInMonths: 60,
        })

        expect(result.monthlyEMI).toBeCloseTo(10623.52, 2)

        expect(result.totalInterest).toBeCloseTo(
            137411.34,
            2,
        )

        expect(result.totalRepayment).toBeCloseTo(
            637411.34,
            2,
        )
    })
    it('handles zero-interest loans', () => {
        const result = calculateEMI({
            amount: 120000,
            annualInterestRate: 0,
            tenureInMonths: 12,
        })

        expect(result).toEqual({
            monthlyEMI: 10000,
            totalInterest: 0,
            totalRepayment: 120000,
        })
    })
    it('calculates EMI for a single month', () => {
        const result = calculateEMI({
            amount: 100000,
            annualInterestRate: 12,
            tenureInMonths: 1,
        })

        expect(result.monthlyEMI).toBeCloseTo(101000, 2)
        expect(result.totalInterest).toBeCloseTo(1000, 2)
        expect(result.totalRepayment).toBeCloseTo(101000, 2)
    })
})