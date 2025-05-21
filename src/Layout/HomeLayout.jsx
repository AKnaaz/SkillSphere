import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Loading from '../components/Loading/Loading';

const HomeLayout = () => {
    const {state} = useNavigation();
    return (
        <div>
            <main>
                {state == "loading" ? <Loading></Loading> : <Outlet></Outlet>}
            </main>
        </div>
    );
};

export default HomeLayout;