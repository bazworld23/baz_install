// components/Gallery.js
'use client'; // Make it a client component since react-slick needs client-side rendering
import React, { useRef } from 'react'; // Import useRef
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton'; // For navigation buttons
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded'; // Previous icon
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded'; // Next icon
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Gallery = () => {
  const sliderRef = useRef(null); // Create a ref for the slider
  const galleryImages = [
    '/gallery/image00001.jpeg',
    '/gallery/image00002.jpeg',
    '/gallery/image00003.jpeg',
    '/gallery/image00004.jpeg',
    '/gallery/image00005.jpeg',
    '/gallery/image00006.jpeg',
    '/gallery/image00007.jpeg',
    '/gallery/image00008.jpeg',
    '/gallery/image00009.jpeg',
    '/gallery/image00010.jpeg',
    '/gallery/image00011.jpeg'
  ];

  const settings = {
    dots: false, // No dots navigation
    infinite: true,
    speed: 500,
    slidesToShow: 1, // Show 3 slides at a time
    slidesToScroll: 1,
    autoplay: true, // Auto-play
    autoplaySpeed: 3000, // Auto-play every 3 seconds
    pauseOnHover: true, // Pause auto-play on hover
    nextArrow: <CustomNextArrow sliderRef={sliderRef} />, // Custom next arrow
    prevArrow: <CustomPrevArrow sliderRef={sliderRef} />, // Custom prev arrow
    
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4, backgroundColor: 'primary.main', color: 'white' }}>
      <Typography variant="h4" component="h2" gutterBottom align="center">
        Το έργο μας
      </Typography>
      <Box sx={{ position: 'relative' }}> {/* Container for slider and buttons */}
        <Slider ref={sliderRef} {...settings}>
          {galleryImages.map((image, index) => (
            <Box key={index} sx={{ px: 1 }}> {/* Add padding around each slide */}
              <Box
                component="img"
                sx={{
                  height: 800,
                  width: '100%',
                  objectFit: 'contain',
                  borderRadius: 1,
                }}
                src={image}
                alt={`Gallery Image ${index + 1}`}
              />
            </Box>
          ))}
        </Slider>
      </Box>
    </Container>
  );
};

// Custom Next Arrow Component
function CustomNextArrow(props) {
  const { className, style, onClick, sliderRef } = props;
  return (
    <IconButton
      onClick={() => sliderRef.current.slickNext()} // Use sliderRef to control Slider
      sx={{
        position: 'absolute',
        top: '50%',
        right: 0,
        transform: 'translateY(-50%)',
        zIndex: 10,
        color: 'white', // Theme primary color
        '&:hover': { color: 'primary.dark' },
      }}
    >
      <ArrowForwardIosRoundedIcon sx={{ fontSize: 30 }} />
    </IconButton>
  );
}

// Custom Prev Arrow Component
function CustomPrevArrow(props) {
  const { className, style, onClick, sliderRef } = props;
  return (
    <IconButton
      onClick={() => sliderRef.current.slickPrev()} // Use sliderRef to control Slider
      sx={{
        position: 'absolute',
        top: '50%',
        left: 0,
        transform: 'translateY(-50%)',
        zIndex: 10,
        color: 'white', // Theme primary color
        '&:hover': { color: 'primary.dark' },
      }}
    >
      <ArrowBackIosNewRoundedIcon sx={{ fontSize: 30 }} />
    </IconButton>
  );
}

export default Gallery;