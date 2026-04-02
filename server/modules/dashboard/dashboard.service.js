import { query } from '../../db/connection.js';

const toNumber = (value) => Number.parseInt(value ?? 0, 10);
const safePercent = (part, whole) => {
  if (!whole) return 0;
  return Number(((part / whole) * 100).toFixed(1));
};

export const getDashboardSummary = async () => {
  const [testCaseCounts, executionCounts] = await Promise.all([
    query(`
      SELECT
        COUNT(*) AS total_test_cases,
        COUNT(*) FILTER (WHERE type = 'Automation') AS automated_test_cases,
        COUNT(*) FILTER (WHERE type = 'Manual') AS manual_test_cases
      FROM test_cases
    `),
    query(`
      SELECT
        COUNT(*) FILTER (WHERE status = 'Passed') AS passed,
        COUNT(*) FILTER (WHERE status = 'Failed') AS failed,
        COUNT(*) FILTER (WHERE status IN ('Skipped', 'Flaky')) AS blocked
      FROM test_executions
    `),
  ]);

  const caseRow = testCaseCounts.rows[0] ?? {};
  const executionRow = executionCounts.rows[0] ?? {};

  const totalTestCases = toNumber(caseRow.total_test_cases);
  const automatedTestCases = toNumber(caseRow.automated_test_cases);
  const manualTestCases = toNumber(caseRow.manual_test_cases);
  const passed = toNumber(executionRow.passed);
  const failed = toNumber(executionRow.failed);
  const blocked = toNumber(executionRow.blocked);

  // Requirement mapping tables are not introduced yet in this repository.
  // Phase 3 will replace placeholders with actual mapping queries.
  const requirementMapped = 0;
  const requirementUnmapped = totalTestCases;

  return {
    totalTestCases,
    automatedTestCases,
    manualTestCases,
    passed,
    failed,
    blocked,
    requirementMapped,
    requirementUnmapped,
    coveragePercent: safePercent(requirementMapped, totalTestCases),
  };
};
