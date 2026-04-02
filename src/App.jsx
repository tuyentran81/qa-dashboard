import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import TestCasesPage from './components/pages/TestCasesPage';
import AnalyticsPage from './components/pages/AnalyticsPage';
import ExecutionPage from './components/pages/ExecutionPage';
import SettingsPage from './components/pages/SettingsPage';
import DashboardPage from './modules/dashboard/pages/DashboardPage';
import { getExecutionTestCases } from './data/mockData';
import { exportToExcel } from './utils/exportUtils';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const handleNavigate = (viewId) => {
    setCurrentView(viewId);
  };

  const handleGenerateReport = () => {
    const data = getExecutionTestCases();
    exportToExcel(data, `Execution_Report_${new Date().toISOString().split('T')[0]}`);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'test-cases':
        return <TestCasesPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'executions':
        return <ExecutionPage />;
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      default:
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      currentView={currentView}
      onNavigate={handleNavigate}
      onGenerateReport={handleGenerateReport}
    >
      {renderContent()}
    </Layout>
  );
}

export default App;
