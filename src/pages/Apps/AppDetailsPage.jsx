import React from "react";
import { useParams, Link } from "react-router-dom";
import trendingAppsData from "../../../public/appData.json";

const formatNumber = (num) => {
  if (num >= 1000000000)
    return (num / 1000000000).toFixed(1).replace(/\.0$/, "") + "B";
  if (num >= 1000000)
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return num.toString();
};

const StarIcon = ({ className = "h-5 w-5 text-orange-400" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const DownloadIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 text-black"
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


const AppDetailsPage = () => {
  const { appId } = useParams();
  const app = trendingAppsData.find((app) => app.id.toString() === appId);

  if (!app) {
    return (
      <div className="bg-gray-100 min-h-screen py-8">
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              App Not Found
            </h1>
            <p className="text-gray-600 mb-6">
              The app you're looking for doesn't exist.
            </p>
            <Link
              to="/apps"
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Back to All Apps
            </Link>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-4">
          <Link
            to="/apps"
            className="text-blue-600 hover:text-blue-800 font-semibold text-sm flex items-center gap-2 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to All Apps
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8 text-center">
            {/* App Image */}
            <div className="mb-6">
              <img
                className="h-32 w-32 rounded-2xl object-cover shadow-lg mx-auto"
                src={app.image}
                alt={`${app.title} logo`}
              />
            </div>
            
            {/* App Title */}
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
              {app.title}
            </h1>
            
            {/* Company Name */}
            <p className="text-lg font-semibold text-blue-600 mb-8">
              {app.companyName}
            </p>
            
            {/* App Stats */}
            <div className="flex justify-center gap-12">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <DownloadIcon />
                  <span className="text-2xl font-bold text-gray-900">
                    {formatNumber(app.downloads)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">Downloads</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <StarIcon className="h-6 w-6 text-orange-400" />
                  <span className="text-2xl font-bold text-gray-900">
                    {app.ratingAvg}
                  </span>
                </div>
                <p className="text-sm text-gray-600">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetailsPage;
