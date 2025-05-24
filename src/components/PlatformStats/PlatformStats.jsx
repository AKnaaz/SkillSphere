import React from 'react';
import CountUp from 'react-countup';
import { GrTasks } from "react-icons/gr";
import { IoPeopleSharp } from "react-icons/io5";
import { MdOutlineTaskAlt } from "react-icons/md";
import { FaTrophy } from "react-icons/fa";

const PlatformStats = () => {
  const stats = [
    { label: "Total Tasks Posted", value: 1200, icon: <GrTasks className='text-purple-700' size={25} /> },
    { label: "Freelancers Joined", value: 800, icon: <IoPeopleSharp className='text-purple-700' size={30} /> },
    { label: "Projects Completed", value: 650, icon: <MdOutlineTaskAlt className='text-purple-700' size={30} /> },
    { label: "Projects Success", value: 1177, icon: <FaTrophy className='text-purple-700' size={30} /> }
  ];

  return (
    <section className="my-10 w-full p-6 text-center border-2 border-purple-700 rounded-2xl">
      <h2 className="text-2xl font-bold mb-6 text-purple-700">Our Journey So Far</h2>
      <div className="flex flex-wrap justify-center gap-16">
        {stats.map((stat, index) => (
          <div key={index} className="bg-purple-100 p-6 rounded-lg shadow w-52">
            <p className='flex justify-center mb-2'>{stat.icon}</p>
            <p className="text-3xl font-bold text-purple-700">
              <CountUp end={stat.value} duration={5} />+
            </p>
            <p className="mt-2 text-gray-700">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PlatformStats;
