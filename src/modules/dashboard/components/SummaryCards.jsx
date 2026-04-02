import React from 'react';
import StatCard from '../../../components/widgets/StatCard';
import { FileText, Bot, UserRound, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

function SummaryCards({ summary, onTotalTestCasesClick }) {
  return (
    <div className="grid-stats">
      <StatCard title="Total Test Cases" value={summary.totalTestCases} icon={<FileText size={20} />} onClick={onTotalTestCasesClick} />
      <StatCard title="Automated" value={summary.automatedTestCases} icon={<Bot size={20} />} />
      <StatCard title="Manual" value={summary.manualTestCases} icon={<UserRound size={20} />} />
      <StatCard title="Passed" value={summary.passed} icon={<CheckCircle size={20} color="var(--success)" />} />
      <StatCard title="Failed" value={summary.failed} icon={<XCircle size={20} color="var(--danger)" />} />
      <StatCard title="Blocked" value={summary.blocked} icon={<AlertTriangle size={20} color="var(--warning)" />} />
    </div>
  );
}

export default SummaryCards;
