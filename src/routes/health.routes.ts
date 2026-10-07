import { Router } from 'express';
import { z } from 'zod';
import { validateBody } from '../middleware/validate';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

const testOrgSchema = z.object({
  orgName: z.string().min(3, { error: 'Org name must be at least 3 characters' }),
  adminEmail: z.email({ error: 'Must be a valid email address' }),
  monthlyQuota: z.number().int().min(100).max(100000),
});

router.post('/test-org', validateBody(testOrgSchema), (req, res) => {
  res.status(201).json({
    message: 'Input passed validation!',
    received: req.body,
  });
});

export default router;