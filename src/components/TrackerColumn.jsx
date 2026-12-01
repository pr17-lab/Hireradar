import { Box, Stack, Typography } from '@mui/material';
import TrackerCard from './TrackerCard';
import { MONO_FONT, STATUS_COLORS } from '../theme';

function TrackerColumn({ status, items, onStatusChange, onEdit, onDelete }) {
  const badgeStyle = STATUS_COLORS[status];

  return (
    <Box sx={{ bgcolor: '#f2efe9', border: 1, borderColor: 'divider', borderRadius: 1, p: 1.25, minHeight: 240 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ pb: 1, mb: 1.25, borderBottom: 1, borderColor: 'divider' }}
      >
        <Typography
          variant="caption"
          sx={{
            fontFamily: MONO_FONT,
            fontWeight: 600,
            textTransform: 'uppercase',
            px: 1,
            py: 0.25,
            borderRadius: 1,
            bgcolor: badgeStyle.bg,
            color: badgeStyle.fg
          }}
        >
          {status}
        </Typography>
        <Typography variant="caption" sx={{ fontFamily: MONO_FONT, color: 'text.secondary' }}>
          {items.length}
        </Typography>
      </Stack>

      {items.length === 0 ? (
        <Box sx={{ border: '1px dashed #c9c4b8', borderRadius: 1, py: 2.5, textAlign: 'center' }}>
          <Typography variant="caption" sx={{ fontFamily: MONO_FONT, color: 'text.secondary' }}>
            No applications
          </Typography>
        </Box>
      ) : (
        <Stack spacing={1}>
          {items.map((item) => (
            <TrackerCard
              key={item.id}
              item={item}
              onStatusChange={onStatusChange}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default TrackerColumn;