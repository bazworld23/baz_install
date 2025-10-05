// components/UI/ServiceCard.js
'use client'

import React from 'react'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'

const ServiceCard = ({ title, categories, image }) => {
  const [open, setOpen] = React.useState(false)
  const theme = useTheme()
  // noSsr avoids server evaluation and hydration mismatch
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'), { noSsr: true })

  return (
    <>
      <div className="flip-card">
        <div className="flip-card-inner">
          {/* FRONT ONLY */}
          <div className="flip-card-front">
            <div className="card-title-wrapper">
              <div className="card-title-container">
                <h2 className="title">{title}</h2>
              </div>
            </div>

            <div className="card-img-container">
              <img src={image} alt={title} />
            </div>

            <div className="card-actions">
              <Button
                variant="contained"
                onClick={() => setOpen(true)}
                sx={{
                  textTransform: 'none',
                  backgroundColor: 'var(--background)',
                  '&:hover': { backgroundColor: '#3a95bf' },
                }}
              >
                Περισσότερα
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* DETAILS MODAL */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullScreen={!!isMobile}
        aria-labelledby="service-details-title"
      >
        <DialogTitle id="service-details-title">{title}</DialogTitle>
        <DialogContent dividers>
          <List dense>
            {categories?.map((category, i) => (
              <ListItem key={i} disableGutters>
                <ListItemText primary={category} />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Κλείσιμο</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ServiceCard
