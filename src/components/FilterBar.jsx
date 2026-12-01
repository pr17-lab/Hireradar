import { Box, Stack, TextField, MenuItem } from '@mui/material';

function FilterBar({
  searchText,
  onSearchChange,
  industry,
  onIndustryChange,
  geo,
  onGeoChange
}) {
  return (
    <Box sx={{ bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 1, p: 2, mb: 2 }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
        <TextField
          label="Search role or company"
          size="small"
          fullWidth
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="e.g. React, Frontend..."
        />
        <TextField
          select
          label="Industry"
          size="small"
          value={industry}
          onChange={(e) => onIndustryChange(e.target.value)}
          sx={{ minWidth: { md: 190 } }}
        >
          <MenuItem value="all">All Industries</MenuItem>
          <MenuItem value="engineering">Engineering</MenuItem>
          <MenuItem value="data-science">Data Science</MenuItem>
          <MenuItem value="design">Design</MenuItem>
          <MenuItem value="marketing">Marketing</MenuItem>
        </TextField>
        <TextField
          select
          label="Region / Geo"
          size="small"
          value={geo}
          onChange={(e) => onGeoChange(e.target.value)}
          sx={{ minWidth: { md: 170 } }}
        >
          <MenuItem value="all">All Regions</MenuItem>
          <MenuItem value="anywhere">Anywhere</MenuItem>
          <MenuItem value="apac">APAC</MenuItem>
          <MenuItem value="usa">USA</MenuItem>
          <MenuItem value="europe">Europe</MenuItem>
        </TextField>
      </Stack>
    </Box>
  );
}

export default FilterBar;