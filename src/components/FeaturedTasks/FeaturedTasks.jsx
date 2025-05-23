import React, { useEffect, useState } from 'react';
import FeaturedCard from './FeaturedCard';

const FeaturedTasks = () => {
  const [featuredTasks, setFeaturedTasks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/featured')
      .then(res => res.json())
      .then(data => setFeaturedTasks(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center"> Featured Tasks</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {featuredTasks.map(task => (
          <FeaturedCard key={task._id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedTasks;
