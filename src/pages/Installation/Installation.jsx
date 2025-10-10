import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../hooks/useAppContext';

const formatNumber = (num) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num.toString();
};

const StarIcon = ({ className = "h-4 w-4 text-orange-400" }) => (
   <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const DownloadIcon = ({ className = "h-4 w-4 text-black" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-gray-600 font-medium">Loading installed apps...</p>
        </div>
    </div>
);

const Installation = () => {
    const { installedApps, uninstallApp, isLoading } = useAppContext();
    const [sortBy, setSortBy] = useState('size');
    const [isPageLoading, setIsPageLoading] = useState(true);

    useEffect(() => {
        document.title = 'APEX APPS - Installation';
        
        // Simulate data fetching
        const timer = setTimeout(() => {
            setIsPageLoading(false);
        }, 1500);
        
        return () => clearTimeout(timer);
    }, []);

    const handleUninstall = async (app) => {
        await uninstallApp(app.id);
    };

    const sortedApps = [...installedApps].sort((a, b) => {
        switch (sortBy) {
            case 'size':
                return b.size - a.size;
            case 'name':
                return a.title.localeCompare(b.title);
            case 'rating':
                return b.ratingAvg - a.ratingAvg;
            default:
                return 0;
        }
    });

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-[#001931] mb-4">Your Installed Apps</h1>
                    <p className="text-xl text-gray-600">Explore All Trending Apps on the Market developed by us.</p>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {installedApps.length} Apps Found
                        </h2>
                    </div>

                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="size">Sort By Size</option>
                            <option value="name">Sort By Name</option>
                            <option value="rating">Sort By Rating</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                            <ChevronDownIcon />
                        </div>
                    </div>
                </div>

                {/* Installation Content */}
                {isPageLoading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        <div className="space-y-4">
                            {sortedApps.map((app) => (
                                <div key={app.id} className="bg-white rounded-xl shadow-md p-6 flex items-center gap-6">
                                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <img 
                                            src={app.image} 
                                            alt={`${app.title} logo`}
                                            className="w-12 h-12 rounded-lg object-cover"
                                        />
                                    </div>
                                    
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{app.title}</h3>
                                        
                                        <div className="flex items-center gap-6 text-sm text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <DownloadIcon className="h-4 w-4 text-green-500" />
                                                <span className="font-medium">{formatNumber(app.downloads)}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <StarIcon className="h-4 w-4 text-orange-400" />
                                                <span className="font-medium">{app.ratingAvg}</span>
                                            </div>
                                            <div className="text-gray-500">
                                                <span className="font-medium">{app.size} MB</span>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <button
                                        onClick={() => handleUninstall(app)}
                                        disabled={isLoading(app.id)}
                                        className="bg-red-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    >
                                        {isLoading(app.id) ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Uninstalling...
                                            </>
                                        ) : (
                                            'Uninstall'
                                        )}
                                    </button>
                                </div>
                            ))}
                        </div>

                        {installedApps.length === 0 && (
                            <div className="text-center py-12">
                                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Apps Installed</h3>
                                <p className="text-gray-600 mb-6">Install some apps from the Apps page to see them here.</p>
                                <a 
                                    href="/apps" 
                                    className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                                >
                                    Browse Apps
                                </a>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Installation;