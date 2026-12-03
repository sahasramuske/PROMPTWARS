import { Router } from 'express';
import {
  getHealth,
  postAiChat,
  postIdentitySuggestions,
} from '../controllers/aiController.js';

const router = Router();

router.get('/health', getHealth);
router.post('/ai/chat', postAiChat);
router.post('/ai/identity-suggestions', postIdentitySuggestions);

export default router;
