import React from 'react';
import AutoPlay from '../components/AutoPlay/AutoPlay';
import FeaturedTasks from '../components/FeaturedTasks/FeaturedTasks';
import PlatformStats from '../components/PlatformStats/PlatformStats';
import TopDevelopers from '../components/TopDevelopers/TopDevelopers';
import Lottie from 'lottie-react';
import heroAnimation from '../assets/hero.json';
import { Link } from 'react-router';

const Home = () => {
    return (
        <div>
            <div className="flex flex-col-reverse md:flex-row items-center justify-between p-4 md:p-8 bg-purple-50 rounded-xl shadow-md">
                <div className="md:w-1/2 text-center md:text-left space-y-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-purple-700">Collaborate and Get Things Done</h1>
                    <p className="text-gray-600">Post your tasks, connect with developers, and boost productivity effortlessly.</p>
                    <Link to="/addTasks">
                        <button className="btn bg-purple-700 text-white px-6 py-2 rounded-full mt-4 hover:bg-purple-800 transition duration-300">
                        Get Started
                    </button>
                    </Link>
                </div>
                <div className="md:w-1/2">
                    <Lottie animationData={heroAnimation} loop={true} />
                </div>
            </div>
            <AutoPlay></AutoPlay>
            <FeaturedTasks></FeaturedTasks>
            <TopDevelopers></TopDevelopers>
            <PlatformStats></PlatformStats>
        </div>
    );
};

export default Home;
