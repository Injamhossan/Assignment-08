import React, { useState } from 'react';
import trendingAppsData from '../../../public/appData.json';


const formatDownloads = (num) => {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    }
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num;
};


const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-400" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);


const AppCard = ({ app }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <div className="w-full h-48 bg-gray-100 flex items-center justify-center p-4">
                 <img src={app.image} alt={app.title} className="max-w-full max-h-full object-contain" />
            </div>
            <div className="p-4">
                <h3 className="text-md font-semibold text-gray-800 truncate">{app.title}</h3>
                <div className="flex justify-between items-center mt-3 text-sm">
                    <div className="flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        <DownloadIcon />
                        <span>{formatDownloads(app.downloads)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <StarIcon />
                        <span className="font-bold text-gray-700">{app.ratingAvg}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};


const TrendingApps = () => {
    const INITIAL_VISIBLE_APPS = 8;
    const [visibleApps, setVisibleApps] = useState(INITIAL_VISIBLE_APPS);

    const handleShowAll = () => {
        setVisibleApps(trendingAppsData.length);
    };

    return (
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Trending Apps</h1>
                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">Explore All Trending Apps on the Market developed by us</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {trendingAppsData.slice(0, visibleApps).map(app => (
                        <AppCard key={app.id} app={app} />
                    ))}
                </div>
                {visibleApps < trendingAppsData.length && (
                    <div className="text-center mt-12">
                        <button
                            onClick={handleShowAll}
                            className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-[#5a349b] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6F42C1] transition-all duration-300"
                        >
                            Show All
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default TrendingApps;