import { useDispatch, useSelector } from 'react-redux';
import { Box, Stack, Typography, Button } from '@mui/material';
import Grid from '@mui/material/Grid2';
import AddIcon from '@mui/icons-material/Add';
import { TRACKER_STATUSES, updateStatus, removeApplication } from '../store/trackerSlice';
import TrackerColumn from '../components/TrackerColumn';

function TrackerPage({ onOpenAdd, onOpenEdit }) {
  const dispatch = useDispatch()
  const items = useSelector((state) => state.tracker.items)

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ sm: 'center' }}
        spacing={1.5}
        sx={{ mb: 2 }}
      >
        <Box>
          <Typography variant="h5">Application Tracker</Typography>
        </Box>
        <Button variant="contained" size="small" disableElevation startIcon={<AddIcon />} onClick={onOpenAdd}>
          Add Indian / Manual Job
        </Button>
      </Stack>
      <Stack direction="row" spacing={1.5} alignItems="flex-start">
        {TRACKER_STATUSES.map((status) => {
          const columnItems = items.filter((item) => item.status === status);
          return (
            <Box key={status} sx={{ flex: 1 }}>
              <TrackerColumn
                status={status}
                items={columnItems}
                onStatusChange={(id, nextStatus) => dispatch(updateStatus({ id, status: nextStatus }))}
                onEdit={onOpenEdit}
                onDelete={(id) => dispatch(removeApplication(id))}
              />
            </Box>
          )
        })}
      </Stack>
    </Box>
  )
}

export default TrackerPage