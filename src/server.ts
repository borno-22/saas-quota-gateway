import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());
app.get('/api/v1/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Saas Quota Gateway is running!',
        timestamp: new Date().toISOString(),
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://locathost:${PORT}`);
});