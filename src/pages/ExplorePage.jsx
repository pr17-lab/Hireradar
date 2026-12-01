import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Stack, Box, Typography, CircularProgress, Alert, Button, Pagination } from '@mui/material';
import { fetchJobs } from '../store/jobSlice';
import { addApplication } from '../store/trackerSlice';
import FilterBar from '../components/FilterBar';
import JobCard from '../components/JobCard';
import { MONO_FONT } from '../theme';

const PAGE_SIZE = 10

function ExplorePage({ onNotify }) {
  const dispatch = useDispatch()
  const { items: jobs, loading, error } = useSelector((state) => state.jobs)
  const trackedItems = useSelector((state) => state.tracker.items)

  const [searchText, setSearchText] = useState('')
  const [industry, setIndustry] = useState('all')
  const [geo, setGeo] = useState('all')
  const [page, setPage] = useState(1)

  useEffect(() => {
    dispatch(fetchJobs({ industry, geo }))
  }, [dispatch, industry, geo])

  function handleSearchChange(value) {
    setSearchText(value)
    setPage(1)
  }

  function handleIndustryChange(value) {
    setIndustry(value)
    setPage(1)
  }

  function handleGeoChange(value) {
    setGeo(value)
    setPage(1)
  }

  function isJobSaved(job) {
    return trackedItems.some((item) => item.link === job.url)
  }

  function handleSaveJob(job) {
    dispatch(
      addApplication({
        company: job.companyName,
        role: job.jobTitle,
        link: job.url,
        source: 'Jobicy',
        workMode: 'Remote',
        city: '',
        status: 'Saved',
        notes: ''
      })
    )
    onNotify(`Saved "${job.jobTitle}" to Tracker.`)
  }

  const filteredJobs = jobs.filter((job) => {
    const query = searchText.trim().toLowerCase()
    if (query) {
      const text = `${job.jobTitle} ${job.companyName} ${job.jobExcerpt || ''}`.toLowerCase();
      if (!text.includes(query)) return false
    }
    return true
  })
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE))
  const startIndex = (page - 1) * PAGE_SIZE
  const pageJobs = filteredJobs.slice(startIndex, startIndex + PAGE_SIZE)

  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5">Remote Job Radar</Typography>
      </Box>

      <FilterBar
        searchText={searchText}
        onSearchChange={handleSearchChange}
        industry={industry}
        onIndustryChange={handleIndustryChange}
        geo={geo}
        onGeoChange={handleGeoChange}
      />

      <Typography variant="caption" sx={{ fontFamily: MONO_FONT, color: 'text.secondary', display: 'block', mb: 1.5 }}>
        {filteredJobs.length} matching listings
      </Typography>

      {loading && (
        <Stack alignItems="center" sx={{ py: 6 }}>
          <CircularProgress size={28} />
        </Stack>
      )}

      {error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => dispatch(fetchJobs({ industry, geo }))}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!loading && !error && filteredJobs.length === 0 && (
        <Box sx={{ bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 1, p: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            No remote listings match your current filters.
          </Typography>
        </Box>
      )}

      <Stack spacing={1.25}>
        {pageJobs.map((job) => (
          <JobCard key={job.id} job={job} isSaved={isJobSaved(job)} onSave={handleSaveJob} />
        ))}
      </Stack>

      {totalPages > 1 && (
        <Stack alignItems="center" sx={{ mt: 2.5 }}>
          <Pagination count={totalPages} page={page} onChange={(_, nextPage) => setPage(nextPage)} color="primary" size="small" />
        </Stack>
      )}
    </Box>
  );
}

export default ExplorePage;