import { Card, CardContent, Stack, Box, Typography, Chip, Button } from '@mui/material';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { MONO_FONT } from '../theme';

function decodeHtml(text) {
  if (!text) return '';
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
}

 function JobCard({ job, isSaved, onSave }) {
  const title = decodeHtml(job.jobTitle)
  const company = decodeHtml(job.companyName);
  const excerpt = decodeHtml(job.jobExcerpt);
  const jobTypes = Array.isArray(job.jobType) ? job.jobType.map(decodeHtml) : [];
  const industries = Array.isArray(job.jobIndustry) ? job.jobIndustry.map(decodeHtml) : [];

  const minSalary = job.salaryMin ?? job.annualSalaryMin;
  const maxSalary = job.salaryMax ?? job.annualSalaryMax;
  const salaryText =
    minSalary || maxSalary
      ? `${job.salaryCurrency || ''} ${minSalary || ''}${minSalary && maxSalary ? ' - ' : ''}${maxSalary || ''}`.trim()
      : null;

  return (
    <Card variant="outlined" sx={{ borderColor: 'divider' }}>
      <CardContent sx={{ '&:last-child': { pb: 2 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ sm: 'flex-start' }}
          spacing={1.5}
        >
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
              <Typography variant="body2" fontWeight={600} color="text.secondary">
                {company}
              </Typography>
              {job.pubDate && (
                <Typography variant="caption" sx={{ fontFamily: MONO_FONT, color: 'text.secondary' }}>
                  {job.pubDate.slice(0, 10)}
                </Typography>
              )}
            </Stack>

            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
              {title}
            </Typography>

            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
              <Chip
                label={job.jobGeo || 'Anywhere'}
                size="small"
                variant="outlined"
                sx={{ fontFamily: MONO_FONT, fontSize: 11 }}
              />
              <Chip
                label={job.jobLevel || 'Any'}
                size="small"
                variant="outlined"
                sx={{ fontFamily: MONO_FONT, fontSize: 11 }}
              />
              {jobTypes.map((type) => (
                <Chip
                  key={type}
                  label={type}
                  size="small"
                  variant="outlined"
                  sx={{ fontFamily: MONO_FONT, fontSize: 11 }}
                />
              ))}
              {industries.map((ind) => (
                <Chip
                  key={ind}
                  label={ind}
                  size="small"
                  sx={{ fontFamily: MONO_FONT, fontSize: 11 }}
                />
              ))}
              {salaryText && (
                <Chip
                  label={salaryText}
                  size="small"
                  color="success"
                  variant="outlined"
                  sx={{ fontFamily: MONO_FONT, fontSize: 11 }}
                />
              )}
            </Stack>

            {excerpt && (
              <Typography variant="body2" color="text.secondary">
                {excerpt}
              </Typography>
            )}
          </Box>

          <Stack direction="row" spacing={1} sx={{ flexShrink: 0 }}>
            <Button
              size="small"
              variant="outlined"
              endIcon={<OpenInNewIcon />}
              component="a"
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Jobicy
            </Button>
            <Button
              size="small"
              variant={isSaved ? 'outlined' : 'contained'}
              disableElevation
              disabled={isSaved}
              startIcon={isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
              onClick={() => onSave(job)}
            >
              {isSaved ? 'Saved' : 'Save'}
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default JobCard