import BrowseCard from '../components/BrowseCard/BrowseCard';
import React from 'react';
import { useLoaderData } from 'react-router';

const BrowseTasks = () => {
    const adds = useLoaderData();
    console.log(adds)
    return (
        <div className='w-11/12 mx-auto p-5 m-5'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-2 lg:gap-6'>
                {
                    adds.map(add => <BrowseCard key={add._id} add={add}></BrowseCard>)
                }
            </div>
        </div>
    );
};

export default BrowseTasks;