import React from 'react';
import Banner from '../Components/Banner';
import GardenerSwiper from '../Components/Gardenerswiper';
import TopTrendingTips from '../Components/TopTip';
import PlantCareGuides from '../Components/PlantCareGuide';
import GardenTools from '../Components/GardenTools';
import About from '../Components/About';

const Home = () => {
    return (
        <>
        <Banner></Banner>
        <GardenerSwiper></GardenerSwiper>
        <TopTrendingTips></TopTrendingTips>
        <PlantCareGuides></PlantCareGuides>
        <GardenTools></GardenTools>
        <About></About>
        </>
    );
};

export default Home;