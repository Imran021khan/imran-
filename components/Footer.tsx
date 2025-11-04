
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white mt-8 py-6 border-t">
            <div className="container mx-auto px-4 text-center text-slate-500">
                <p>&copy; {new Date().getFullYear()} Mega Calculator Clone. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
