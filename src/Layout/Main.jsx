import React from 'react';
import { Outlet } from 'react-router';
import Hearder from '../Pages/Header/Hearder';
import Footer from '../Pages/Footer/Footer';

const Main = () => {
    return (
        <div>
            <Hearder/>
            <Outlet></Outlet>
            <Footer/>
        </div>
    );
};

export default Main;