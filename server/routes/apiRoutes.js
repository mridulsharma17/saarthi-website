import { Router } from 'express';
import {
  getHealth,
  submitContact,
  submitDeleteAccount,
} from '../controllers/apiController.js';
import { formLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.get('/health', getHealth);
router.post('/contact', formLimiter, submitContact);
router.post('/delete-account', formLimiter, submitDeleteAccount);

export default router;
