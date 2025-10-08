import React from 'react';
import Banner from '../../components/Banner/Banner';
import DownloadSection from '../../components/DownloadSection/DownloadSection';
import TrendingApps from '../../components/TrendingApps/TrendingApps';

const Home = () => {
    return (
        <div>
            <Banner />
            <DownloadSection />
            <TrendingApps />
        </div>
    );
};

export default Home;