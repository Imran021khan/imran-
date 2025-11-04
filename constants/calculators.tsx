
import React from 'react';
import type { Category, Calculator, CalculationResult } from '../types';

// Icons (Heroicons)
const CalculatorIcon = ({ className = 'w-8 h-8' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V13.5Zm0 2.25h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.498-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5ZM9 3.75H6.75A2.25 2.25 0 0 0 4.5 6v12a2.25 2.25 0 0 0 2.25 2.25h10.5A2.25 2.25 0 0 0 19.5 18V6a2.25 2.25 0 0 0-2.25-2.25H15M9 3.75V3h1.5v.75M15 3.75V3h-1.5v.75M9 3.75h6" />
    </svg>
);
const HeartIcon = ({ className = 'w-8 h-8' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
);
const BanknotesIcon = ({ className = 'w-8 h-8' }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V6.375c0-.621.504-1.125 1.125-1.125h.375m16.5 0h.375a1.125 1.125 0 0 1 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V6.375c0-.621.504-1.125 1.125-1.125h.375M3.75 21v-6.136a1.125 1.125 0 0 1 1.125-1.125h13.5a1.125 1.125 0 0 1 1.125 1.125V21" />
    </svg>
);


export const CATEGORIES: Category[] = [
    { id: 'math', name: 'Math Calculators', description: 'Perform various mathematical calculations, from basic percentages to more complex problems.', icon: CalculatorIcon },
    { id: 'health', name: 'Health Calculators', description: 'Monitor your health and fitness with tools like BMI and age calculators.', icon: HeartIcon },
    { id: 'finance', name: 'Finance Calculators', description: 'Manage your finances with calculators for interest, loans, and investments.', icon: BanknotesIcon },
];

export const CALCULATORS: Calculator[] = [
    {
        id: 'percentage',
        name: 'Percentage Calculator',
        description: 'Calculate percentages of numbers.',
        categoryId: 'math',
        inputs: [
            { name: 'percentage', label: 'What is [X] %', type: 'number', placeholder: 'e.g., 5' },
            { name: 'total', label: 'of [Y]?', type: 'number', placeholder: 'e.g., 150' },
        ],
        calculate: (inputs): CalculationResult | null => {
            const percentage = parseFloat(inputs.percentage);
            const total = parseFloat(inputs.total);
            if (isNaN(percentage) || isNaN(total)) return null;
            const result = (total * percentage) / 100;
            return { value: result.toLocaleString() };
        },
    },
    {
        id: 'bmi',
        name: 'BMI Calculator',
        description: 'Calculate your Body Mass Index (BMI).',
        categoryId: 'health',
        inputs: [
            { name: 'weight', label: 'Weight (kg)', type: 'number', placeholder: 'e.g., 70' },
            { name: 'height', label: 'Height (cm)', type: 'number', placeholder: 'e.g., 175' },
        ],
        calculate: (inputs): CalculationResult | null => {
            const weight = parseFloat(inputs.weight);
            const height = parseFloat(inputs.height);
            if (isNaN(weight) || isNaN(height) || height === 0) return null;
            const heightInMeters = height / 100;
            const bmi = weight / (heightInMeters * heightInMeters);
            let category = '';
            if (bmi < 18.5) category = 'Underweight';
            else if (bmi < 24.9) category = 'Normal weight';
            else if (bmi < 29.9) category = 'Overweight';
            else category = 'Obesity';
            return {
                value: bmi.toFixed(2),
                details: <p>Category: <span className="font-semibold">{category}</span></p>
            };
        },
    },
    {
        id: 'age',
        name: 'Age Calculator',
        description: 'Calculate your age from your date of birth.',
        categoryId: 'health',
        inputs: [
            { name: 'birthdate', label: 'Date of Birth', type: 'date' },
        ],
        calculate: (inputs): CalculationResult | null => {
            const birthDate = new Date(inputs.birthdate);
            if (isNaN(birthDate.getTime())) return null;

            const today = new Date();
            let years = today.getFullYear() - birthDate.getFullYear();
            let months = today.getMonth() - birthDate.getMonth();
            let days = today.getDate() - birthDate.getDate();

            if (days < 0) {
                months--;
                days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
            }
            if (months < 0) {
                years--;
                months += 12;
            }
            if (years < 0) return { value: 'Invalid Date', details: 'Birth date cannot be in the future.' };
            
            return {
                value: `${years} years`,
                details: `${months} months, and ${days} days old.`
            };
        },
    },
    {
        id: 'simple-interest',
        name: 'Simple Interest Calculator',
        description: 'Calculate simple interest on a principal amount.',
        categoryId: 'finance',
        inputs: [
            { name: 'principal', label: 'Principal Amount ($)', type: 'number', placeholder: 'e.g., 1000' },
            { name: 'rate', label: 'Annual Interest Rate (%)', type: 'number', placeholder: 'e.g., 5' },
            { name: 'time', label: 'Time Period (Years)', type: 'number', placeholder: 'e.g., 2' },
        ],
        calculate: (inputs): CalculationResult | null => {
            const principal = parseFloat(inputs.principal);
            const rate = parseFloat(inputs.rate);
            const time = parseFloat(inputs.time);
            if (isNaN(principal) || isNaN(rate) || isNaN(time)) return null;

            const interest = (principal * rate * time) / 100;
            const totalAmount = principal + interest;

            return {
                value: `$${interest.toFixed(2)}`,
                details: (
                    <div>
                        <p>Total Interest: <span className="font-semibold">${interest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></p>
                        <p>Total Amount: <span className="font-semibold">${totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></p>
                    </div>
                )
            };
        },
    },
];
