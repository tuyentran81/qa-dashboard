import express from 'express';
import * as dashboardController from './dashboard.controller.js';

const router = express.Router();

router.get('/summary', dashboardController.getDashboardSummary);

export default router;
