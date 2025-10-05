// components/Hero.js
import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid2';
import ServiceCard from './UI/ServiceCard';

const Hero = () => {
  const services = [
    {
      title: 'Συναρμολόγηση επίπλων',
      image: '/services/instal-website_icon 1.png',
      categories: [
        'Ντέξιον', 'Ντουλάπα', 'Συρταρίερα', 'Κρεβάτι', 'Κομοδίνο',
        'Τραπέζι', 'Σύνθετο σαλονιού', 'Καρέκλα', 'Πολυθρόνα', 'Καναπές'
      ]
    },
    {
      title: 'Τοποθέτηση βάσης TV',
      image: '/services/instal-website_icon 2.png',
      categories: [
        'Τοποθέτηση τηλεόρασης',
        'Τοποθέτηση βάσης τηλεόρασης'
      ]
    },
    {
      title: 'Επιτοίχιες αναρτήσεις',
      image: '/services/instal-website_icon 3.png',
      categories: [ 'Κάδρα', 'Καθρέφτες', 'Κουρτινοξυλα', 'Ράφια', 'Βιβλιοθήκες' ]
    },
  ];

  return (
    <Container maxWidth="false" sx={{ py: 4 }}>
      <Grid container spacing={4} justifyContent="center" alignItems="center">
        {services.map((service, index) => (
          <Grid key={index} xs={12} sm={6} md={4}>
            <ServiceCard
              title={service.title}
              categories={service.categories}
              image={service.image}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Hero;