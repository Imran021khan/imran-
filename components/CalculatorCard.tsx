
import React from 'react';
import { Link } from 'react-router-dom';

interface CalculatorCardProps {
    to: string;
    title: string;
    description: string;
    Icon: React.ComponentType<{ className?: string }>;
}

const CalculatorCard: React.FC<CalculatorCardProps> = ({ to, title, description, Icon }) => {
    return (
        <Link 
            to={to} 
            className="block bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
        >
            <div className="flex items-center mb-3">
                <div className="bg-blue-100 p-3 rounded-full mr-4 group-hover:bg-blue-500 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
            </div>
            <p className="text-slate-600">{description}</p>
        </Link>
    );
};

export default CalculatorCard;
