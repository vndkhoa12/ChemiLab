import express from 'express';
import { sendFeedback, getAllFeedbacks, getGroupedFeedbacks } from '../controllers/feedbackController.js';

const router = express.Router();

router.post('/', sendFeedback);
router.get('/', getAllFeedbacks);
router.get('/grouped', getGroupedFeedbacks); 

export default router;