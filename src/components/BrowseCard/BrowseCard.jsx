import React from 'react';
import { Link } from 'react-router';

const BrowseCard = ({add}) => {
    const {_id, title, category, deadline, budget} = add

    return (
        <div className="card bg-purple-100 card-sm shadow-sm border border-purple-700">
  <div className="card-body text-black">
    <h2 className="card-title">Title: {title}</h2>
    <p><span className='mr-1 font-bold'>Category:</span> {category}</p>
    <p><span className='mr-1 font-bold'>Deadline:</span>{deadline}</p>
    <p><span className='mr-1 font-bold'>Budget:</span>{budget}$</p>
    <div className="justify-end card-actions">
      <Link to={`/task/${_id}`}>
        <button className="btn bg-purple-700 text-white rounded-full">See Details</button>
      </Link>
    </div>
  </div>
</div>
    );
};

export default BrowseCard;