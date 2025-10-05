import React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import PhoneIcon from '@mui/icons-material/Phone';
import ChatIcon from '@mui/icons-material/Chat';
import { Instagram } from '@mui/icons-material';

const Contact = () => {
  const phoneNumber = '+306989869779';
  const viberLink = `viber://chat?number=%2B${phoneNumber}`;

  return (
    <Container maxWidth={false} sx={{ py: 6, backgroundColor: 'primary.main', color: 'white' }}>
      <Typography variant="h4" component="h2" align="center" gutterBottom>
        Επικοινωνία
      </Typography>
      <Typography variant="body1" align="center" sx={{ mb: 4 }}>
        Στείλτε μας φωτογραφίες των επίπλων σας μέσω Viber ή καλέστε μας απευθείας για ραντεβού.
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<ChatIcon />}
          href={viberLink}
        >
          Στείλτε στο Viber
        </Button>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<PhoneIcon />}
          href={`tel:${phoneNumber}`}
        >
          Καλέστε μας
        </Button>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<Instagram />}
          href="https://www.instagram.com/install_athens/"
        >
          Instagram
        </Button>
      </Box>
    </Container>
  );
};

export default Contact;
