import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import PopularTours from '../components/PopularTours';
import Newsletter from '../components/Newsletter';

const Home = () => {
    return (
        <>
            <Hero />
            <Features />
            <PopularTours />
            <Newsletter />
        </>
    );
};

export default Home;
