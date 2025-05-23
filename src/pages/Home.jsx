import React from 'react';
import AutoPlay from '../components/AutoPlay/AutoPlay';
import FeaturedTasks from '../components/FeaturedTasks/FeaturedTasks';

const Home = () => {
    return (
        <div>
            <AutoPlay></AutoPlay>
            <FeaturedTasks></FeaturedTasks>
        </div>
    );
};

export default Home;