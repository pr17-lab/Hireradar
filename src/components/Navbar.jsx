import { AppBar, Toolbar, Container, Stack, Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RadarIcon from '@mui/icons-material/Radar';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { MONO_FONT } from '../theme';

function Navbar({ onOpenAdd }) {
  const location = useLocation();
  const trackerCount = useSelector((state) => state.tracker.items.length);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ bgcolor: 'background.default', borderBottom: 1, borderColor: 'divider' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 54, justifyContent: 'space-between', gap: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1.25}>
            <RadarIcon fontSize="small" color="primary" />
            <Typography
              component={Link}
              to="/"
              sx={{
                fontFamily: MONO_FONT,
                fontWeight: 600,
                fontSize: 15,
                color: 'text.primary',
                textDecoration: 'none'
              }}
            >
              HIRERADAR
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              component={Link}
              to="/"
              size="small"
              variant={location.pathname === '/' ? 'outlined' : 'text'}
            >
              Explore
            </Button>
            <Button
              component={Link}
              to="/tracker"
              size="small"
              variant={location.pathname === '/tracker' ? 'outlined' : 'text'}
            >
              Tracker ({trackerCount})
            </Button>
            <Button variant="contained" size="small" disableElevation startIcon={<AddIcon />} onClick={onOpenAdd}>
              Add Job
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;