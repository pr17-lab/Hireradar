import { Card, CardContent, CardActions, Stack, Box, Typography, Chip, Select, MenuItem, IconButton } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { TRACKER_STATUSES } from '../store/trackerSlice';
import { MONO_FONT } from '../theme';

 function TrackerCard({ item, onStatusChange, onEdit, onDelete }) {
  return (
    <Card variant="outlined" sx={{ borderColor: 'divider' }}>
      <CardContent sx={{ p: 1.5, pb: 1 }}>
        <Typography variant="body2" fontWeight={600}>
          {item.role}
        </Typography>
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
          {item.company}
        </Typography>

        <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
          <Chip label={item.source} size="small" variant="outlined" sx={{ fontFamily: MONO_FONT, fontSize: 11 }} />
          <Chip label={item.workMode} size="small" variant="outlined" sx={{ fontFamily: MONO_FONT, fontSize: 11 }} />
          {item.city && <Chip label={item.city} size="small" variant="outlined" sx={{ fontFamily: MONO_FONT, fontSize: 11 }} />}
        </Stack>

        {item.notes && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', pl: 1, borderLeft: 2, borderColor: 'divider' }}>
            {item.notes}
          </Typography>
        )}
      </CardContent>

      <CardActions sx={{ px: 1.5, py: 1, borderTop: 1, borderColor: 'divider', justifyContent: 'space-between' }}>
        <Select
          size="small"
          value={item.status}
          onChange={(e) => onStatusChange(item.id, e.target.value)}
          sx={{ fontFamily: MONO_FONT, fontSize: 11, height: 28 }}
        >
          {TRACKER_STATUSES.map((status) => (
            <MenuItem key={status} value={status} sx={{ fontSize: 12 }}>
              {status}
            </MenuItem>
          ))}
        </Select>

        <Box>
          <IconButton size="small" onClick={() => onEdit(item)}>
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" color="error" onClick={() => onDelete(item.id)}>
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>
      </CardActions>
    </Card>
  );
}

export default TrackerCard;