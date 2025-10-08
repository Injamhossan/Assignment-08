import React from 'react';
import Navbar from '../components/Header/Navbar';
import Footer from '../components/Footer/Footer';
import Banner from '../components/Banner/Banner';
import DownloadSection from '../components/DownloadSection/DownloadSection';
import TrendingApps from '../components/TrendingApps/TrendingApps';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Banner></Banner>
            <DownloadSection></DownloadSection>
            <TrendingApps></TrendingApps>
            <Footer></Footer>

        </div>
    );
};

export default Root;