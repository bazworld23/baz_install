// components/AboutUs.js
import React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';


const AboutUs = () => {
  const infoCards = [
    { number: '5', text: 'χρόνια εμπειρίας' },
    { number: '500+', text: 'Ικανοποιημένοι πελάτες' },
    { number: '1000+', text: 'συναρμολογήσεις προιόντων' },
  ];

  return (
    <Container maxWidth="false" sx={{ py: 4, backgroundColor: 'primary.main', color: 'white' }}>
      <Typography variant="h4" component="h2" gutterBottom align="center">
        Σχετικά με εμάς
      </Typography>
      <Box sx={{ textAlign: 'center', mb: 4 }}> {/* Add mb for margin below text */}
        <Typography variant="body1">
          Αναλαμβάνουμε την τοποθέτηση και συναρμολόγηση επίπλων σε όλη την Αττική γρήγορα και οικονομικά, με δυνατότητα εξυπηρέτησης αυθημερών!
        </Typography>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Στείλτε μας φωτογραφίες του επίπλου σας στο Viber και θα λάβετε την προσφορά σας άμεσα!
        </Typography>
        <Typography variant="body1" sx={{ mt: 2, fontStyle: 'italic' }}>
          *Ελάχιστη χρέωση 25 €*
        </Typography>
      </Box>

      {/* Info Cards Section */}
      <Grid container spacing={3} justifyContent="center"> {/* Use Grid for layout */}
        {infoCards.map((card, index) => (
          <Grid xs={12} sm={4} key={index}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: '180px', // Adjust size as needed
                height: '180px',
                borderRadius: '50%',
                backgroundColor: 'white',
                color: 'primary.main',
                border: '2px solid #808184',
                mx: 'auto', // Center circles in Grid item
                p: 2, // Padding inside circle
              }}
            >
              <Typography variant="h3" component="div" sx={{ fontWeight: 'bold', lineHeight: 1, textAlign: 'center' }}>
                {card.number}
              </Typography>
              <Typography variant="body2" sx={{ textAlign: 'center', mt: 1, fontSize: '0.9rem' }}>
                {card.text}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AboutUs;