import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Image from 'next/image';

const Header = () => {
  return (
    <AppBar position="static" color="primary">
      <Container maxWidth="lg">
        <Toolbar>
          <Image 
                src={'/instal-website_logo.png'} 
                alt="Install - Furniture Assembly Co. Logo" 
                width={90} 
                height={30} 
                style={{ marginRight: 16 }} />
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;