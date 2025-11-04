
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CATEGORIES, CALCULATORS } from '../constants/calculators';
import CalculatorCard from '../components/CalculatorCard';

const CategoryPage: React.FC = () => {
    const { categoryId } = useParams<{ categoryId: string }>();

    const category = CATEGORIES.find(c => c.id === categoryId);
    const calculators = CALCULATORS.filter(calc => calc.categoryId === categoryId);

    if (!category) {
        return <div className="text-center text-red-500">Category not found.</div>;
    }

    return (
        <div>
            <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block">&larr; Back to Categories</Link>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-slate-800 mb-2">{category.name}</h1>
                <p className="text-lg text-slate-600">{category.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {calculators.map((calc) => (
                    <CalculatorCard
                        key={calc.id}
                        to={`/calculator/${calc.id}`}
                        title={calc.name}
                        description={calc.description}
                        Icon={category.icon} 
                    />
                ))}
            </div>
        </div>
    );
};

export default CategoryPage;
