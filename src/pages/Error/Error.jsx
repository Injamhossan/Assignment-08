import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';

const Error = () => {
    return (
        <div>
            <Navbar />
            <div className="bg-gray-50 min-h-screen flex items-center justify-center">
                <div className="text-center"> 
                <div className="mb-8">
                    <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-16 w-16 text-red-500" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2} 
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
                            />
                        </svg>
                    </div>
                </div>

                {/* Error Message */}
                <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                <h2 className="text-3xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
                <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                    Sorry, the page you are looking for doesn't exist or has been moved.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link 
                        to="/"
                        className="bg-blue-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors shadow-lg hover:shadow-xl"
                    >
                        Back to Home
                    </Link>
                    <Link 
                        to="/apps"
                        className="bg-gray-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-600 transition-colors shadow-lg hover:shadow-xl"
                    >
                        Browse Apps
                    </Link>
                </div>

                {/* Additional Help */}
                <div className="mt-12 text-sm text-gray-500">
                    <p>If you think this is an error, please contact support.</p>
                </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Error;
