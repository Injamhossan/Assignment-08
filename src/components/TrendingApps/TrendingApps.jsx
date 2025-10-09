import React from "react";
import { Link } from "react-router-dom";
import trendingAppsData from "../../../public/appData.json";

// Helper functions and Icons
const formatNumber = (num) => {
  if (num >= 1000000000)
    return (num / 1000000000).toFixed(1).replace(/\.0$/, "") + "B";
  if (num >= 1000000)
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return num.toString();
};

const StarIcon = ({ className = "h-4 w-4 text-orange-400" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const DownloadIcon = ({ className = "h-4 w-4 text-black" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
    />
  </svg>
);

const TrendingApps = () => {
  const trendingApps = trendingAppsData.slice(0, 8);

  return (
    <div className="max-w-[1750px] mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Trending Apps</h2>
        <p className="text-xl text-gray-600">
          Discover the most popular apps on the market
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {trendingApps.map((app) => (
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

                {/* Company Name */}
                <p className="text-sm text-blue-600 mb-4">{app.companyName}</p>

                {/* App Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <DownloadIcon className="h-4 w-4" />
                    <span className="font-medium">
                      {formatNumber(app.downloads)}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-orange-400">
                    <StarIcon className="h-4 w-4" />
                    <span className="font-medium">
                      {app.ratingAvg || "N/A"}
                    </span>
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

      {/* View All Button */}
      <div className="text-center mt-12">
        <Link
          to="/apps"
          className="inline-flex items-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
        >
          View All Apps
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 ml-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default TrendingApps;
