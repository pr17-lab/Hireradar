import { useState, useEffect } from 'react';
import { Dialog, Box, Stack, Typography, TextField, MenuItem, Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { TRACKER_STATUSES } from '../store/trackerSlice';

const emptyForm = {
  company: '',
  role: '',
  link: '',
  source: 'Naukri',
  workMode: 'Hybrid',
  city: '',
  status: 'Applied',
  notes: ''
};

 function ApplicationModal({ open, editingItem, onClose, onSave }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingItem) {
      setForm(editingItem);
    } else {
      setForm(emptyForm);
    }
    setError('');
  }, [open, editingItem]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.company.trim() || !form.role.trim()) {
      setError('Please enter both Company and Role.');
      return;
    }

    onSave(
      {
        ...form,
        company: form.company.trim(),
        role: form.role.trim()
      },
      editingItem ? editingItem.id : null
    );
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit} sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ pb: 1.5, mb: 2, borderBottom: 1, borderColor: 'divider' }}
        >
          <Typography variant="h6">{editingItem ? 'Edit Application' : 'Add Application'}</Typography>
          <IconButton size="small" onClick={onClose}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>

        <Stack spacing={1.5}>
          <TextField
            label="Company *"
            size="small"
            fullWidth
            value={form.company}
            onChange={(e) => handleChange('company', e.target.value)}
          />
          <TextField
            label="Role *"
            size="small"
            fullWidth
            value={form.role}
            onChange={(e) => handleChange('role', e.target.value)}
          />
          <TextField
            label="Job Link"
            size="small"
            fullWidth
            value={form.link}
            onChange={(e) => handleChange('link', e.target.value)}
            placeholder="https://..."
          />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <TextField
              select
              label="Source"
              size="small"
              fullWidth
              value={form.source}
              onChange={(e) => handleChange('source', e.target.value)}
            >
              <MenuItem value="Jobicy">Jobicy</MenuItem>
              <MenuItem value="LinkedIn">LinkedIn</MenuItem>
              <MenuItem value="Naukri">Naukri</MenuItem>
              <MenuItem value="Wellfound">Wellfound</MenuItem>
              <MenuItem value="Company Site">Company Site</MenuItem>
            </TextField>

            <TextField
              select
              label="Status"
              size="small"
              fullWidth
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              {TRACKER_STATUSES.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <TextField
              select
              label="Work Mode"
              size="small"
              fullWidth
              value={form.workMode}
              onChange={(e) => handleChange('workMode', e.target.value)}
            >
              <MenuItem value="Remote">Remote</MenuItem>
              <MenuItem value="Hybrid">Hybrid</MenuItem>
              <MenuItem value="Onsite">Onsite</MenuItem>
            </TextField>

            <TextField
              label="City"
              size="small"
              fullWidth
              value={form.city}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="e.g. Bengaluru"
            />
          </Stack>

          <TextField
            label="Notes"
            multiline
            rows={3}
            size="small"
            fullWidth
            value={form.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
          />

          {error && (
            <Typography variant="caption" color="error">
              {error}
            </Typography>
          )}
        </Stack>

        <Stack direction="row" justifyContent="flex-end" spacing={1} sx={{ mt: 2.5, pt: 1.5, borderTop: 1, borderColor: 'divider' }}>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disableElevation>
            Save
          </Button>
        </Stack>
      </Box>
    </Dialog>
  );
}

export default ApplicationModal;