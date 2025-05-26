import React, { useEffect, useState } from 'react';
import FeaturedCard from './FeaturedCard';

const FeaturedTasks = () => {
  const [featuredTasks, setFeaturedTasks] = useState([]);

  useEffect(() => {
    fetch('https://assignment-ten-server-khaki.vercel.app/featured')
      .then(res => res.json())
      .then(data => setFeaturedTasks(data));
  }, []);

  return (
    <div className="p-6 border-2 mt-8 border-purple-700 rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 text-center text-purple-700 "> Featured Tasks</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {featuredTasks.map(task => (
          <FeaturedCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedTasks;
