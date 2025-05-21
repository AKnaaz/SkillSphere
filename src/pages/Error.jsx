import React, { useEffect } from 'react';
import errorImg from "../assets/error.jpg"
import { Link } from 'react-router';
import { Helmet } from 'react-helmet';

const Error = () => {
    useEffect(() => {
              document.title = `AppStore - Error`;
            }, []);
    return (
        <div className='py-28 px-10 w-1/3 mx-auto '>
            <Helmet>
                <title>Freelance - Error</title>
            </Helmet>
            <div className="shadow-md py-5">
            <figure>
                <img className='rounded-md shadow-lg'
                src={errorImg}
                alt="Shoes" />
            </figure>
            <div className="space-y-5 pt-4">
                <h2 className="text-4xl text-red-500 font-bold text-center">404 - page not found</h2>
                <p className='text-center'>Oops! The page you're looking for doesn't exist.</p>
                <div className="card-actions justify-center">
                <Link to="/"><button className="btn bg-red-500 text-white">Go Back Home</button></Link>
                </div>
            </div>
            </div>
        </div>
    );
};

export default Error;