import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Header/Navbar';
import Footer from '../components/Footer/Footer';

const Root = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isPageLoading, setIsPageLoading] = useState(false);
    const location = useLocation();

    // Initial website loading
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000); // 2 seconds initial loading

        return () => clearTimeout(timer);
    }, []);

    // Page navigation loading
    useEffect(() => {
        setIsPageLoading(true);
        const timer = setTimeout(() => {
            setIsPageLoading(false);
        }, 1000); // 1 second for page transitions

        return () => clearTimeout(timer);
    }, [location.pathname]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <span className="loading loading-infinity" style={{ width: '80px', height: '80px', color: '#632EE3' }}></span>
            </div>
        );
    }

    return (
        <div>
            {isPageLoading && (
                <div className="fixed top-0 left-0 w-full h-full bg-white bg-opacity-90 flex items-center justify-center z-50">
                    <span className="loading loading-infinity" style={{ width: '80px', height: '80px', color: '#632EE3' }}></span>
                </div>
            )}
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default Root;