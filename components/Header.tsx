
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-4">
                <Link to="/" className="text-2xl font-bold text-slate-800 hover:text-blue-600 transition-colors">
                    Mega Calculator
                </Link>
            </div>
        </header>
    );
};

export default Header;
