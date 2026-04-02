import React, { useEffect, useState } from 'react';
import PieChartWidget from '../../../components/widgets/PieChartWidget';
import BarChartWidget from '../../../components/widgets/BarChartWidget';
import BuildTrendWidget from '../../../components/widgets/BuildTrendWidget';
import NewCasesTrendWidget from '../../../components/widgets/NewCasesTrendWidget';
import FlakyTestsWidget from '../../../components/widgets/FlakyTestsWidget';
import SummaryCards from '../components/SummaryCards';
import { getDashboardSummary } from '../services/dashboardApi';
import { defaultDashboardSummary } from '../../../types/dashboard';

function DashboardPage({ onNavigate }) {
  const [summary, setSummary] = useState(defaultDashboardSummary);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const response = await getDashboardSummary();
        setSummary(response);
      } catch (err) {
        setError('Unable to load dashboard summary. Showing defaults.');
      } finally {
        setIsLoading(false);
      }
    };

    loadSummary();
  }, []);

  return (
    <div className="dashboard-container">
      {error && <div className="dashboard-banner-error">{error}</div>}
      {isLoading ? <div className="dashboard-loading">Loading dashboard summary...</div> : <SummaryCards summary={summary} onTotalTestCasesClick={() => onNavigate?.('test-cases')} />}

      <div className="grid-charts-row-1">
        <div className="widget-wrapper span-1">
          <PieChartWidget />
        </div>
        <div className="widget-wrapper span-1">
          <FlakyTestsWidget />
        </div>
        <div className="widget-wrapper span-1">
          <NewCasesTrendWidget />
        </div>
      </div>

      <div className="grid-charts-row-2">
        <div className="widget-wrapper span-2">
          <BarChartWidget />
        </div>
        <div className="widget-wrapper span-2">
          <BuildTrendWidget />
        </div>
      </div>

      <style>{`
        .dashboard-container { display: flex; flex-direction: column; gap: 1.5rem; max-width: 1600px; margin: 0 auto; }
        .grid-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; }
        .grid-charts-row-1 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .grid-charts-row-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .widget-wrapper { height: 100%; min-height: 350px; }
        .dashboard-loading { padding: 0.75rem 1rem; background: var(--bg-secondary); border-radius: 8px; }
        .dashboard-banner-error { padding: 0.75rem 1rem; background: rgba(239, 68, 68, 0.12); color: #dc2626; border-radius: 8px; }
        @media (max-width: 1200px) {
          .grid-charts-row-1 { grid-template-columns: repeat(2, 1fr); }
          .grid-charts-row-2 { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .grid-charts-row-1, .grid-charts-row-2 { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

export default DashboardPage;
