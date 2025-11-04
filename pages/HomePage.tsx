
import React from 'react';
import { CATEGORIES } from '../constants/calculators';
import CalculatorCard from '../components/CalculatorCard';

const HomePage: React.FC = () => {
    return (
        <div>
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-2">Welcome to Mega Calculator</h1>
                <p className="text-lg text-slate-600">Your one-stop destination for a variety of calculators.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {CATEGORIES.map((category) => (
                    <CalculatorCard
                        key={category.id}
                        to={`/category/${category.id}`}
                        title={category.name}
                        description={category.description}
                        Icon={category.icon}
                    />
                ))}
            </div>
        </div>
    );
};

export default HomePage;
