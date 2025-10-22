import React from 'react';
import Header from '../../components/ui/Header';
import ControlPanel from './ControlPanel';
import UsageKPICards from './UsageKPICards';
import UsagePatternChart from './UsagePatternChart';
import UsageDistributionPanel from './UsageDistributionPanel';
import ComparisonCharts from './ComparisonCharts';
import UsageDetailsTable from './UsageDetailsTable';

const UsageAnalyticsDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Usage Analytics Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Comprehensive database utilization insights for capacity planning and usage pattern analysis
          </p>
        </div>

        {/* Control Panel */}
        <ControlPanel />

        {/* KPI Cards */}
        <UsageKPICards />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mb-8">
          {/* Primary Visualization Area - 12 cols equivalent */}
          <div className="xl:col-span-3">
            <UsagePatternChart />
          </div>
          
          {/* Side Panel - 4 cols equivalent */}
          <div className="xl:col-span-1">
            <UsageDistributionPanel />
          </div>
        </div>

        {/* Comparison Charts */}
        <ComparisonCharts />

        {/* Detailed Usage Table */}
        <UsageDetailsTable />
      </main>
    </div>
  );
};

export default UsageAnalyticsDashboard;