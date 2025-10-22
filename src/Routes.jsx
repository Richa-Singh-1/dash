import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./components/NotFound";
import QueryPerformanceAnalysis from './pages/query-performance-analysis';
import DatabaseOverviewDashboard from './pages/database-overview-dashboard';
import DatabaseHealthMonitor from './pages/database-health-monitor';
import UsageAnalyticsDashboard from './pages/usage-analytics-dashboard';
import AccountPreferences from './pages/account-preferences';
import DatabaseMonitoring from './pages/database-monitoring';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<DatabaseOverviewDashboard />} />
        <Route path="/query-performance-analysis" element={<QueryPerformanceAnalysis />} />
        <Route path="/database-overview-dashboard" element={<DatabaseOverviewDashboard />} />
        <Route path="/database-health-monitor" element={<DatabaseHealthMonitor />} />
        <Route path="/usage-analytics-dashboard" element={<UsageAnalyticsDashboard />} />
        <Route path="/account-preferences" element={<AccountPreferences />} />
        <Route path="/database-monitoring" element={<DatabaseMonitoring />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
