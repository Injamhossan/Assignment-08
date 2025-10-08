import React, { useState } from 'react';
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

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const Apps = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { installApp, uninstallApp, isInstalled, isLoading } = useAppContext();
    
    // Filter apps based on search term
    const filteredApps = trendingAppsData.filter(app => 
        app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleInstall = async (e, app) => {
        e.preventDefault();
        e.stopPropagation();
        await installApp(app);
    };

    const handleUninstall = async (e, app) => {
        e.preventDefault();
        e.stopPropagation();
        await uninstallApp(app.id);
    };

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header with count and search */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            ({filteredApps.length}) Apps Found
                        </h1>
                    </div>
                    
                    {/* Search Bar */}
                    <div className="relative w-full sm:w-80">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon />
                        </div>
                        <input
                            type="text"
                            placeholder="Search Apps"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-black placeholder-gray-500"
                        />
                    </div>
                </div>

                {/* Apps Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredApps.map((app) => (
                        <div 
                            key={app.id} 
                            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group relative w-full max-w-[435px] h-[348px] mx-auto"
                        >
                            <Link to={`/apps/${app.id}`} className="block h-full">
                                <div className="p-6 h-full flex flex-col">
                                    {/* App Icon */}
                                    <div className="w-full h-56 bg-gray-200 rounded-lg mb-2 flex items-center justify-center flex-shrink-0">
                                        <img 
                                            src={app.image} 
                                            alt={`${app.title} logo`}
                                            className="h-40 w-40 rounded-lg object-cover"
                                        />
                                    </div>
                                    
                                    {/* App Title */}
                                    <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-blue-600 transition-colors flex-shrink-0">
                                        {app.title}
                                    </h3>
                                    
                                    {/* Download Count and Rating */}
                                    <div className="flex items-center justify-between text-sm mt-auto">
                                        <div className="flex items-center space-x-2 text-black">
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
                            
                            {/* Install/Uninstall Button */}
                            <div className="absolute bottom-4 right-4">
                                {isInstalled(app.id) ? (
                                    <button
                                        onClick={(e) => handleUninstall(e, app)}
                                        disabled={isLoading(app.id)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                                            isLoading(app.id)
                                                ? 'bg-red-100 text-red-700 cursor-not-allowed'
                                                : 'bg-red-500 text-white hover:bg-red-600'
                                        }`}
                                    >
                                        {isLoading(app.id) ? (
                                            <div className="flex items-center gap-2">
                                                <div className="w-4 h-4 border border-red-700 border-t-transparent rounded-full animate-spin"></div>
                                                Uninstalling...
                                            </div>
                                        ) : (
                                            'Uninstall'
                                        )}
                                    </button>
                                ) : (
                                    <button
                                        onClick={(e) => handleInstall(e, app)}
                                        disabled={isLoading(app.id)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                                            isLoading(app.id)
                                                ? 'bg-blue-100 text-blue-700 cursor-not-allowed'
                                                : 'bg-green-500 text-white hover:bg-green-600'
                                        }`}
                                    >
                                        {isLoading(app.id) ? (
                                            <div className="flex items-center gap-2">
                                                <div className="w-4 h-4 border border-blue-700 border-t-transparent rounded-full animate-spin"></div>
                                                Installing...
                                            </div>
                                        ) : (
                                            'Install'
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* No results message */}
                {filteredApps.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No apps found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Apps;