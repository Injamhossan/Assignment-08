import React from 'react';
import { Link } from 'react-router-dom';
import trendingAppsData from '../../../public/appData.json';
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

const TrendingApps = () => {
    const { installApp, isInstalled, isLoading } = useAppContext();
    // Show only first 8 apps for the 2x4 grid
    const displayApps = trendingAppsData.slice(0, 8);

    const handleInstall = async (e, app) => {
        e.preventDefault(); // Prevent navigation to app details
        e.stopPropagation();
        await installApp(app);
    };

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Trending Apps</h2>
                    <p className="text-xl text-gray-600">Discover the most popular apps right now</p>
                </div>
                
                {/* 2x4 Grid Layout */}
                <div className="grid grid-cols-4 gap-6 mb-8">
                    {displayApps.map((app) => (
                        <div 
                            key={app.id} 
                            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group relative"
                        >
                            <Link to={`/apps/${app.id}`} className="block">
                                <div className="p-6">
                                    {/* App Icon */}
                                    <div className="w-full h-40 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                                        <img 
                                            src={app.image} 
                                            alt={`${app.title} logo`}
                                            className="h-24 w-24 rounded-lg object-cover"
                                        />
                                    </div>
                                    
                                    {/* App Title */}
                                    <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors">
                                        {app.title}
                                    </h3>
                                    
                                    {/* Download Count and Rating */}
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center space-x-2 text-green-500">
                                            <DownloadIcon className="h-4 w-4" />
                                            <span className="font-medium">{formatNumber(app.downloads)}</span>
                                        </div>
                                        <div className="flex items-center space-x-2 text-orange-400">
                                            <StarIcon className="h-4 w-4" />
                                            <span className="font-medium">{app.ratingAvg || 'N/A'}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                            
                            {/* Install Button */}
                            <div className="absolute bottom-4 right-4">
                                <button
                                    onClick={(e) => handleInstall(e, app)}
                                    disabled={isInstalled(app.id) || isLoading(app.id)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                                        isInstalled(app.id) 
                                            ? 'bg-green-100 text-green-700 cursor-not-allowed' 
                                            : isLoading(app.id)
                                            ? 'bg-blue-100 text-blue-700 cursor-not-allowed'
                                            : 'bg-green-500 text-white hover:bg-green-600'
                                    }`}
                                >
                                    {isLoading(app.id) ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border border-blue-700 border-t-transparent rounded-full animate-spin"></div>
                                            Installing...
                                        </div>
                                    ) : isInstalled(app.id) ? (
                                        'Installed'
                                    ) : (
                                        'Install'
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Show All Button */}
                <div className="text-center">
                    <Link 
                        to="/apps"
                        className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                        Show All
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default TrendingApps;