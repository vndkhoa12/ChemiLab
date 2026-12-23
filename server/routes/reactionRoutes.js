import express from 'express';
import { createLog, getAllLogs } from '../controllers/reactionController.js';

const router = express.Router();

router.get('/', getAllLogs);
router.post('/', createLog);

export default router;