import React from 'react';
import AutoPlay from '../components/AutoPlay/AutoPlay';
import FeaturedTasks from '../components/FeaturedTasks/FeaturedTasks';
import PlatformStats from '../components/PlatformStats/PlatformStats';
import TopDevelopers from '../components/TopDevelopers/TopDevelopers';

const Home = () => {
    return (
        <div>
            <AutoPlay></AutoPlay>
            <FeaturedTasks></FeaturedTasks>
            <TopDevelopers></TopDevelopers>
            <PlatformStats></PlatformStats>
        </div>
    );
};

export default Home;