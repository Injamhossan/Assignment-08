import React, { useState } from 'react';
import { AppContext } from './AppContext.js';

export const AppProvider = ({ children }) => {
    const [installedApps, setInstalledApps] = useState([]);
    const [loadingApps, setLoadingApps] = useState(new Set());

    const installApp = async (app) => {
        setLoadingApps(prev => new Set(prev).add(app.id));
        
        // Simulate installation delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setInstalledApps(prev => [...prev, { ...app, installedAt: new Date() }]);
        setLoadingApps(prev => {
            const newSet = new Set(prev);
            newSet.delete(app.id);
            return newSet;
        });
    };

    const uninstallApp = async (appId) => {
        setLoadingApps(prev => new Set(prev).add(appId));
        
        // Simulate uninstallation delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setInstalledApps(prev => prev.filter(app => app.id !== appId));
        setLoadingApps(prev => {
            const newSet = new Set(prev);
            newSet.delete(appId);
            return newSet;
        });
    };

    const isInstalled = (appId) => {
        return installedApps.some(app => app.id === appId);
    };

    const isLoading = (appId) => {
        return loadingApps.has(appId);
    };

    const value = {
        installedApps,
        installApp,
        uninstallApp,
        isInstalled,
        isLoading
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
