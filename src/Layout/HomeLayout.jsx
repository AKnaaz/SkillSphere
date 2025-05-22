import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Loading from '../components/Loading/Loading';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const HomeLayout = () => {
    const {state} = useNavigation();
    return (
        <div> 
            <Navbar></Navbar>
            <main className='min-h-screen'>
                {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
            </main>
            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;