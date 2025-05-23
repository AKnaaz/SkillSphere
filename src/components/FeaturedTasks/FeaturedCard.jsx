import React from 'react';

const FeaturedCard = ({ task }) => {
  const { title, category, deadline, budget } = task;

  return (
    <div className="card bg-purple-100 card-sm shadow-sm border border-purple-700">
  <div className="card-body text-black">
    <h2 className="card-title">Title: {title}</h2>
    <p><span className='mr-1 font-bold'>Category:</span> {category}</p>
    <p><span className='mr-1 font-bold'>Deadline:</span>{deadline}</p>
    <p><span className='mr-1 font-bold'>Budget:</span>{budget}$</p>
    <div className="justify-end card-actions">
    </div>
  </div>
</div>
  );
};

export default FeaturedCard;
