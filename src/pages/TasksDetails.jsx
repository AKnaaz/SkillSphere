import React from 'react';
import { useLoaderData } from 'react-router';

const TasksDetails = () => {
  const task = useLoaderData();
  console.log("Loaded task:", task)
  const {name, email, title, category, deadline, budget, description } = task;

  return (
    <div className='p-28'>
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

