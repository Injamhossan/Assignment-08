import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import trendingAppsData from '../../../public/appData.json';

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

const LoadingSpinner = () => (
    <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-gray-600 font-medium">Loading apps...</p>
        </div>
    </div>
);

const Apps = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        document.title = 'APEX APPS - Apps';
        
        // Simulate data fetching
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        
        return () => clearTimeout(timer);
    }, []);
    
    // Filter apps based on search term
    const filteredApps = trendingAppsData.filter(app => 
        app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8">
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

                {/* Apps Content */}
                {isLoading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        {/* Apps Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredApps.map((app) => (
                                <div 
                                    key={app.id} 
                                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                                >
                                    <Link to={`/apps/${app.id}`} className="block">
                                        <div className="p-6">
                                            {/* App Icon */}
                                            <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                                                <img 
                                                    src={app.image} 
                                                    alt={`${app.title} logo`}
                                                    className="h-32 w-32 rounded-lg object-cover"
                                                />
                                            </div>
                                            
                                            {/* App Title */}
                                            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                                {app.title}
                                            </h3>

                                            <p className="text-sm text-blue-600 mb-4">{app.companyName}</p>
                                            
                                            {/* App Stats */}
                                            <div className="flex items-center justify-between text-sm">
                                                <div className="flex items-center space-x-2 text-gray-600">
                                                    <DownloadIcon className="h-4 w-4" />
                                                    <span className="font-medium">{formatNumber(app.downloads)}</span>
                                                </div>
                                                <div className="flex items-center space-x-2 text-orange-400">
                                                    <StarIcon className="h-4 w-4" />
                                                    <span className="font-medium">{app.ratingAvg || 'N/A'}</span>
                                                </div>
                                                <div className="text-gray-500">
                                                  <span className="font-medium">{app.size} MB</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>

                        {/* No results message */}
                        {filteredApps.length === 0 && (
                           <div className="text-center py-12">
                           <div className="flex items-center justify-center mx-auto mb-4">
                               <img src="/App-Error.png" alt="App Not Found" className="mb-4" />
                           </div>
                           <h1 className="text-4xl font-bold text-[#001931] mb-4">App Not Found</h1>
                           <p className="text-gray-600 mb-6">No apps found matching your search.</p>
                           <button 
                               onClick={() => setSearchTerm('')}
                               className="bg-blue-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                           >
                               Clear Search
                           </button>
                       </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Apps;