import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';

const Error = () => {
    useEffect(() => {
        document.title = 'APEX APPS - Page Not Found';
    }, []);

    return (
        <div>
            <Navbar />
            <div className="bg-gray-50 min-h-screen flex items-center justify-center">
                <div className="text-center"> 
                <div className="mb-8">
                    <div className="flex items-center justify-center mx-auto mb-4">
                       <img src="/error-404.png" alt="" />
                    </div>
                </div>

                <h2 className="text-3xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
                <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                    Sorry, the page you are looking for doesn't exist or has been moved.
                </p>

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
