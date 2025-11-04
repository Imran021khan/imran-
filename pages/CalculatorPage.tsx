
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CALCULATORS } from '../constants/calculators';
import type { CalculationResult } from '../types';

const CalculatorPage: React.FC = () => {
    const { calculatorId } = useParams<{ calculatorId: string }>();
    const calculator = CALCULATORS.find(c => c.id === calculatorId);

    const [inputValues, setInputValues] = useState<{ [key: string]: string }>({});
    const [result, setResult] = useState<CalculationResult | null>(null);

    useEffect(() => {
        if (calculator) {
            const initialValues: { [key: string]: string } = {};
            calculator.inputs.forEach(input => {
                initialValues[input.name] = input.defaultValue || '';
            });
            setInputValues(initialValues);
            setResult(null);
        }
    }, [calculator]);

    if (!calculator) {
        return <div className="text-center text-red-500">Calculator not found.</div>;
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValues({
            ...inputValues,
            [e.target.name]: e.target.value,
        });
    };

    const handleCalculate = (e: React.FormEvent) => {
        e.preventDefault();
        const calculationResult = calculator.calculate(inputValues);
        setResult(calculationResult);
    };

    const handleClear = () => {
        const initialValues: { [key: string]: string } = {};
        calculator.inputs.forEach(input => {
            initialValues[input.name] = '';
        });
        setInputValues(initialValues);
        setResult(null);
    };

    return (
        <div>
            <Link to={`/category/${calculator.categoryId}`} className="text-blue-600 hover:underline mb-6 inline-block">&larr; Back to Category</Link>
            <div className="bg-white p-6 md:p-10 rounded-xl shadow-lg">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">{calculator.name}</h1>
                    <p className="text-slate-600 mt-2">{calculator.description}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleCalculate} className="space-y-6">
                        {calculator.inputs.map(input => (
                            <div key={input.name}>
                                <label htmlFor={input.name} className="block text-sm font-medium text-slate-700 mb-1">{input.label}</label>
                                <input
                                    type={input.type}
                                    id={input.name}
                                    name={input.name}
                                    value={inputValues[input.name] || ''}
                                    onChange={handleInputChange}
                                    placeholder={input.placeholder}
                                    required
                                    className="w-full px-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        ))}
                        <div className="flex space-x-4 pt-4">
                            <button type="submit" className="flex-1 bg-blue-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                                Calculate
                            </button>
                            <button type="button" onClick={handleClear} className="flex-1 bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-md hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-colors">
                                Clear
                            </button>
                        </div>
                    </form>

                    <div className="bg-slate-50 rounded-lg p-6 flex flex-col items-center justify-center min-h-[200px]">
                        {result ? (
                            <div className="text-center">
                                <p className="text-slate-500 text-sm mb-2">Result</p>
                                <p className="text-5xl font-bold text-blue-600 break-words">{result.value}</p>
                                {result.details && <div className="mt-4 text-slate-600">{result.details}</div>}
                            </div>
                        ) : (
                            <div className="text-center text-slate-500">
                                <p>Your result will be displayed here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CalculatorPage;
