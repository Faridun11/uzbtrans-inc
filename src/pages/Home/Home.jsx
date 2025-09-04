import React from 'react';
import SEO from './../../components/SEO/SEO';
import Swipper from './../Home1/Swipper/Swipper';
import AboutUs1 from './../Home1/AboutUs1/AboutUs1';
import AboutUs2 from './../Home1/AboutUs2/AboutUs2';
import DriverUs1 from './../Driver1/DriverUs1/DriverUs1';
import Servise from './../Home1/Servise/Servise';
import Swipper1 from './../Home1/Swipper1/Swipper1';

const Home = () => {
    return (
        <>
            <SEO
                title="UZB TRANS INC | Reliable Logistics Services in USA"
                description="UZB TRANS INC - provides fast and secure freight, trucking, and driver services across the USA."
                keywords="logistics, freight, trucking, USA transport"
                image="https://i.postimg.cc/SxMsTSd7/all-uzbtransinc-img.png"
                url="https://www.uzbtransinc.com"
            />

            <Swipper />
            <AboutUs1 />
            <AboutUs2 />
            <DriverUs1 />
            <Servise />
            <Swipper1 />
        </>
    );
};

export default Home;
