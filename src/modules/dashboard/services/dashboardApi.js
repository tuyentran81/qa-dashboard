import { apiClient } from '../../../services/apiClient';

export const getDashboardSummary = async () => {
  return apiClient.get('/dashboard/summary');
};
