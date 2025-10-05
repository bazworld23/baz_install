import Box from '@mui/material/Box';
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

export default function HomePage() {
  return (
    <div>
      <Header />
      <Box component="main">
        <div className='grid-bg-container'>
          <Hero />
        </div>
        <AboutUs />
        <div className='grid-bg-container'>
          <Gallery />
        </div>
        <Contact />
      </Box>
    </div>
  );
}