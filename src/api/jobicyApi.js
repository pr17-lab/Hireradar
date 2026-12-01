import axios from 'axios';

export async function fetchJobicyJobs(industry, geo) {
  const params = { count: 50 };

  if (industry !== 'all') {
    params.industry = industry;
  }
  if (geo !== 'all') {
    params.geo = geo;
  }

  const response = await axios.get('https://jobicy.com/api/jobs', { params });
  return response.data.jobs || [];
}