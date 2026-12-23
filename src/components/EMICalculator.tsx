import { useState } from 'react'
import type {
    LoanFormData,
    EMIResult,
    ValidationErrors,
} from '../types/loan'

import { calculateEMI } from '../utils/calculateEMI'
import { validateInputs } from '../utils/validateInputs'
import { formatCurrency } from '../utils/formatCurrency'

const initialFormData: LoanFormData = {
    amount: '500000',
    annualInterestRate: '10',
    tenureInMonths: '60',
}

const fields = [
    {
        name: 'amount',
        label: 'Loan amount',
        unit: '₹',
        placeholder: '500000',
        step: 'any',
    },
    {
        name: 'annualInterestRate',
        label: 'Annual interest rate',
        unit: '%',
        placeholder: '10',
        step: 'any',
    },
    {
        name: 'tenureInMonths',
        label: 'Loan tenure',
        unit: 'Months',
        placeholder: '60',
        step: '1',
    },
] as const

export default function EMICalculator() {
    const [formData, setFormData] =
        useState<LoanFormData>(initialFormData)

    function handleChange(
        field: keyof LoanFormData,
        value: string,
    ) {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }))
    }

    function handleReset() {
        setFormData(initialFormData)
    }
    // console.log(formData)
    const validation = validateInputs(formData)

    const errors: ValidationErrors = validation.success
        ? {}
        : validation.errors

    let result: EMIResult | null = null

    let calculationError: string | null = null

    if (validation.success) {
        try {
            result = calculateEMI(validation.data)
        } catch (error) {
            if (!(error instanceof RangeError)) {
                throw error
            }

            calculationError = error.message
        }
    }
    return (
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
            { }

            <section className="p-6 sm:p-10">
                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-slate-900">
                        Loan details
                    </h2>

                    <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-md px-2 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-600"
                    >
                        Reset
                    </button>
                </div>

                <div className="space-y-6">
                    {fields.map((field) => (
                        <div key={field.name}>
                            <label
                                htmlFor={field.name}
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                {field.label}
                                <span className="sr-only">
                                    {' '}({field.unit})
                                </span>
                            </label>

                            <div className="relative">
                                <input
                                    id={field.name}
                                    name={field.name}
                                    type="number"
                                    step={field.step}
                                    placeholder={field.placeholder}
                                    value={formData[field.name]}
                                    required
                                    aria-invalid={Boolean(errors[field.name])}
                                    aria-describedby={
                                        errors[field.name]
                                            ? `${field.name}-error`
                                            : undefined
                                    }
                                    onChange={(event) =>
                                        handleChange(
                                            field.name,
                                            event.target.value,
                                        )
                                    }
                                    className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-24 text-base font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-3 ${errors[field.name]
                                        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                                        : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-100'
                                        }`}
                                />

                                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-slate-500">
                                    {field.unit}
                                </span>
                            </div>

                            {errors[field.name] && (
                                <p
                                    id={`${field.name}-error`}
                                    className="mt-2 text-sm text-red-600"
                                >
                                    {errors[field.name]}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            { }

            <section
                aria-live="polite"
                className="flex flex-col justify-center bg-slate-900 p-6 text-white sm:p-10"
            >
                <div>
                    <p className="text-sm font-medium text-slate-300">
                        Monthly EMI
                    </p>

                    <p className="mt-3 wrap-anywhere text-4xl font-bold tracking-tight text-emerald-400 sm:text-5xl">
                        {result
                            ? formatCurrency(result.monthlyEMI)
                            : '₹ --'}
                    </p>
                </div>

                <div className="my-8 h-px bg-slate-700" />

                <dl className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <dt className="text-sm text-slate-300">
                            Principal amount
                        </dt>

                        <dd className="wrap-anywhere font-semibold">
                            {result && validation.success
                                ? formatCurrency(validation.data.amount)
                                : '₹ --'}
                        </dd>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <dt className="text-sm text-slate-300">
                            Total interest
                        </dt>

                        <dd className="wrap-anywhere font-semibold">
                            {result
                                ? formatCurrency(result.totalInterest)
                                : '₹ --'}
                        </dd>
                    </div>

                    <div className="border-t border-slate-700 pt-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <dt className="text-sm text-slate-300">
                                Total repayment
                            </dt>

                            <dd className="wrap-anywhere text-xl font-bold">
                                {result
                                    ? formatCurrency(result.totalRepayment)
                                    : '₹ --'}
                            </dd>
                        </div>
                    </div>
                </dl>

                {calculationError && (
                    <p
                        role="alert"
                        className="mt-6 rounded-xl bg-red-400/10 p-3 text-sm text-red-300"
                    >
                        {calculationError}
                    </p>
                )}

                {!validation.success && (
                    <p className="mt-6 text-sm text-slate-400">
                        Enter valid loan details to calculate your EMI.
                    </p>
                )}
            </section>
        </div>
    )
}