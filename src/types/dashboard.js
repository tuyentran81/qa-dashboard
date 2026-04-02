/**
 * @typedef {Object} DashboardSummaryResponse
 * @property {number} totalTestCases
 * @property {number} automatedTestCases
 * @property {number} manualTestCases
 * @property {number} passed
 * @property {number} failed
 * @property {number} blocked
 * @property {number} requirementMapped
 * @property {number} requirementUnmapped
 * @property {number} coveragePercent
 */

export const defaultDashboardSummary = {
  totalTestCases: 0,
  automatedTestCases: 0,
  manualTestCases: 0,
  passed: 0,
  failed: 0,
  blocked: 0,
  requirementMapped: 0,
  requirementUnmapped: 0,
  coveragePercent: 0,
};
