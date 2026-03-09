import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material'
import { NavLink } from 'react-router-dom'

const linkStyles = ({ isActive }) => ({
  textDecoration: 'none',
  color: 'inherit',
  fontWeight: isActive ? 700 : 500
})

export default function NavBar() {
  return (
    <AppBar position="static" color="default" elevation={0} className="app-bar">
      <Toolbar className="app-toolbar">
        <Typography variant="h6" component="div" className="app-title">
          React Form Builder
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button component={NavLink} to="/create-form" sx={linkStyles}>
            Create Form
          </Button>
          <Button component={NavLink} to="/form-builder" sx={linkStyles}>
            Form Builder
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}
