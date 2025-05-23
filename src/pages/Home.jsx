import React from 'react';
import AutoPlay from '../components/AutoPlay/AutoPlay';
import FeaturedTasks from '../components/FeaturedTasks/FeaturedTasks';
import PlatformStats from '../components/PlatformStats/PlatformStats';
import TaskTips from '../components/TaskTips/TaskTips';

const Home = () => {
    return (
        <div>
            <AutoPlay></AutoPlay>
            <FeaturedTasks></FeaturedTasks>
            
            <PlatformStats></PlatformStats>
        </div>
    );
};

export default Home;