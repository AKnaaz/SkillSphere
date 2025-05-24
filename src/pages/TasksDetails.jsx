import React, { useEffect, useState } from 'react';
import { useLoaderData, useLocation } from 'react-router';

const TasksDetails = () => {
  const task = useLoaderData();
  const location = useLocation();
  const taskId = task._id;

  const { name, email, title, category, deadline, budget, description } = task;

  const [bidsCount, setBidsCount] = useState(0);

  useEffect(() => {
    const storedBids = JSON.parse(localStorage.getItem('bidsCount')) || {};
    const count = storedBids[taskId] || 0;
    setBidsCount(count);

    if (location.state?.newBid) {
      const newCount = count + 1;
      setBidsCount(newCount);
      storedBids[taskId] = newCount;
      localStorage.setItem('bidsCount', JSON.stringify(storedBids));
    }
  }, [location.state, taskId]);

  return (
    <div className='p-20'>
      <h2 className='text-center text-purple-700 text-lg font-semibold mb-2'>
        You bid for {bidsCount} opportunities.
      </h2>

      <h1 className='text-center text-purple-700 text-2xl font-bold app mb-5'>Task Details</h1>
      <div className="p-6 max-w-md mx-auto bg-purple-100 rounded-xl shadow-md space-y-4 border border-purple-700 text-purple-700">
        <h2 className="text-2xl font-bold">Title: {title}</h2>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Category:</strong> {category}</p>
        <p><strong>Description:</strong> {description}</p>
        <p><strong>Deadline:</strong> {deadline}</p>
        <p><strong>Budget:</strong> ${budget}</p>
      </div>
    </div>
  );
};

export default TasksDetails;
