import express from 'express';
import { config } from './config';
import { jobService } from './services/jobService';

const app = express();
app.use(express.json());

app.post('/jobs/ingest', async (req, res) => {
    try {
        const jobs = req.body.jobs;
        if (!Array.isArray(jobs)) {
            return res.status(400).json({ error: 'Invalid payload: jobs must be an array' });
        }
        const result = await jobService.ingestJobs(jobs);
        res.json(result);
    } catch (error) {
        console.error('Error ingesting jobs:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
});
