import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import trendingAppsData from "../../../public/appData.json";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAppContext } from "../../hooks/useAppContext";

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

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-300 rounded-lg p-3 shadow-lg">
        <p className="text-black font-medium">{label}</p>
        <p className="text-orange-500 text-sm">
          count : {formatNumber(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

const AppDetailsPage = () => {
  const { appId } = useParams();
  const { installApp, uninstallApp, isInstalled, isLoading } = useAppContext();
  const app = trendingAppsData.find((app) => app.id.toString() === appId);

  useEffect(() => {
    if (app) {
      document.title = `${app.title}`;
    } else {
      document.title = 'APEX APPS - App Not Found';
    }
  }, [app]);

  const handleInstall = async () => {
    try {
      await installApp(app);
      toast.success(`${app.title} installed successfully!`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } catch (error) {
      console.error("Install error:", error);
      toast.error("Failed to install app. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  const handleUninstall = async () => {
    try {
      await uninstallApp(app.id);
      toast.success(`${app.title} Uninstalled successfully!`, {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } catch (error) {
      console.error("Uninstall error:", error);
      toast.error("Failed to uninstall app. Please try again.", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    }
  };

  if (!app) {
    return (
      <div className="bg-gray-100 min-h-screen py-10">
  <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
    <div className="flex flex-col items-center text-center">
      <img src="/public/App-Error.png" alt="App Not Found" className="mb-4" />
      <h1 className="text-4xl font-bold text-[#001931] mb-4">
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

  const chartData = [...app.ratings]
    .map((item) => ({
      name: `${item.name.charAt(0)} ★`,
      count: item.count,
    }))
    .reverse();

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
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
          <div className="p-6 md:flex">
            <img
              className="h-28 w-28 rounded-2xl object-cover shadow-md mx-auto md:mx-0"
              src={app.image}
              alt={`${app.title} logo`}
            />
            <div className="mt-4 text-center md:mt-0 md:ml-6 md:text-left">
              <h1 className="text-3xl font-extrabold text-gray-900">
                {app.title}
              </h1>
              <p className="text-md font-semibold text-blue-600 hover:underline cursor-pointer">
                {app.companyName}
              </p>
              <div className="mt-4">
                {isInstalled(app.id) ? (
                  <button
                    onClick={handleUninstall}
                    disabled={isLoading(app.id)}
                    className={`w-full md:w-auto font-bold py-3 px-10 rounded-lg transition-colors shadow-sm ${
                      isLoading(app.id)
                        ? "bg-red-100 text-red-700 cursor-not-allowed"
                        : "bg-red-500 text-white hover:bg-red-600"
                    }`}
                  >
                    {isLoading(app.id) ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-red-700 border-t-transparent rounded-full animate-spin"></div>
                        Uninstalling...
                      </div>
                    ) : (
                      "Uninstall"
                    )}
                  </button>
                ) : (
                  <button
                    onClick={handleInstall}
                    disabled={isLoading(app.id)}
                    className={`w-full md:w-auto font-bold py-3 px-10 rounded-lg transition-colors shadow-sm ${
                      isLoading(app.id)
                        ? "bg-blue-100 text-blue-700 cursor-not-allowed"
                        : "bg-green-500 text-white hover:bg-green-600"
                    }`}
                  >
                    {isLoading(app.id) ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-blue-700 border-t-transparent rounded-full animate-spin"></div>
                        Installing...
                      </div>
                    ) : (
                      "Install"
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="px-6 py-4 flex justify-around border-y border-gray-200 text-center">
            <div>
              <div className="flex items-center justify-center gap-1">
                <span className="text-lg font-bold text-black">
                  {app.ratingAvg}
                </span>{" "}
                <StarIcon className="h-4 w-4 text-orange-400" />
              </div>
              <p className="text-xs text-black">
                {formatNumber(app.reviews)} reviews
              </p>
            </div>
            <div className="border-l border-gray-200"></div>
            <div className="flex items-center justify-center gap-2">
              <DownloadIcon />
              <p className="text-xs text-black">
                {formatNumber(app.downloads)}+
              </p>
            </div>

            <div className="border-l border-gray-200"></div>
            <div>
              <span className="text-lg font-bold text-black">
                {app.size} MB
              </span>
              <p className="text-xs text-black">Size</p>
            </div>
          </div>
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">
              About this app
            </h2>
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
              {app.description}
            </p>
          </div>

          <div className="p-6 border-t border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Ratings and reviews
            </h2>
            <div className="flex items-center gap-6">
              <div className="flex-shrink-0 text-center">
                <p className="text-5xl font-bold text-gray-800">
                  {app.ratingAvg}
                </p>
                <div className="flex justify-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.round(app.ratingAvg)
                          ? "text-orange-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-orange-400 mt-2">
                  {formatNumber(app.reviews)}
                </p>
              </div>

              <div className="w-full h-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                  >
                    <XAxis type="number" hide />
                    <YAxis
                      type="category"
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 13, fill: "#6b7280" }}
                    />
                    <Tooltip
                      content={<CustomTooltip />}
                      cursor={{ fill: "#f3f4f6" }}
                    />
                    <Bar
                      dataKey="count"
                      fill="#FF9800"
                      radius={[0, 5, 5, 0]}
                      barSize={12}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetailsPage;
