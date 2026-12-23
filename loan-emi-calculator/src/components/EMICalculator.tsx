import { useState } from 'react'
import type { LoanFormData } from '../types/loan'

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
                                    onChange={(event) =>
                                        handleChange(
                                            field.name,
                                            event.target.value,
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3.5 pr-24 text-base font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-3 focus:ring-emerald-100"
                                />

                                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm font-medium text-slate-500">
                                    {field.unit}
                                </span>
                            </div>

                            { }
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
                        ₹ --
                    </p>
                </div>

                <div className="my-8 h-px bg-slate-700" />

                <dl className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <dt className="text-sm text-slate-300">
                            Principal amount
                        </dt>

                        <dd className="font-semibold">
                            ₹ --
                        </dd>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <dt className="text-sm text-slate-300">
                            Total interest
                        </dt>

                        <dd className="font-semibold">
                            ₹ --
                        </dd>
                    </div>

                    <div className="border-t border-slate-700 pt-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <dt className="text-sm text-slate-300">
                                Total repayment
                            </dt>

                            <dd className="text-xl font-bold">
                                ₹ --
                            </dd>
                        </div>
                    </div>
                </dl>
            </section>
        </div>
    )
}