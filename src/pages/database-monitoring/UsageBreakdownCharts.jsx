import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import Icon from '../../components/AppIcon';

const UsageBreakdownCharts = ({ data, selectedDatabase, timeRange }) => {
  const [chartType, setChartType] = useState('bar');
  const [dataView, setDataView] = useState('elements');

  const chartTypeOptions = [
    { value: 'bar', label: 'Bar Chart' },
    { value: 'pie', label: 'Pie Chart' }
  ];

  const dataViewOptions = [
    { value: 'elements', label: 'Top Elements' },
    { value: 'categories', label: 'By Category' }
  ];

  // Colors for charts
  const COLORS = [
    '#2563EB', '#059669', '#D97706', '#DC2626', '#7C3AED',
    '#0EA5E9', '#EC4899', '#10B981', '#F59E0B', '#EF4444'
  ];

  const currentData = dataView === 'elements' ? data?.topElementsByUsage : data?.categoryBreakdown;

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-sm text-primary">
            Usage: {payload?.[0]?.value?.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground">
            {payload?.[0]?.payload?.percentage}% of total
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom label for pie chart
  const renderLabel = (entry) => {
    return `${entry?.percentage}%`;
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Usage Breakdown Analytics</h3>
            <p className="text-sm text-muted-foreground">
              {dataView === 'elements' ? 'Top 10 elements by usage' : 'Usage by category'} for {selectedDatabase === 'all' ? 'all databases' : selectedDatabase} ({timeRange})
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              onClick={() => alert('Export chart data functionality would be implemented here')}
            >
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Share"
              iconPosition="left"
              onClick={() => alert('Share chart functionality would be implemented here')}
            >
              Share
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Data View"
            options={dataViewOptions}
            value={dataView}
            onChange={setDataView}
            placeholder="Select data view"
          />

          <Select
            label="Chart Type"
            options={chartTypeOptions}
            value={chartType}
            onChange={setChartType}
            placeholder="Select chart type"
          />

          <div className="flex items-end">
            <Button
              variant="outline"
              iconName="RefreshCw"
              iconPosition="left"
              onClick={() => window.location?.reload()}
            >
              Refresh
            </Button>
          </div>

          <div className="flex items-end">
            <Button
              variant="primary"
              iconName="TrendingUp"
              iconPosition="left"
              onClick={() => alert('Advanced analytics functionality would be implemented here')}
            >
              Advanced Analytics
            </Button>
          </div>
        </div>
      </div>
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-semibold text-foreground">
                {dataView === 'elements' ? 'Top Elements Usage' : 'Category Usage Distribution'}
              </h4>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setChartType('bar')}
                  className={`p-2 rounded transition-smooth ${chartType === 'bar' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Icon name="BarChart3" size={16} />
                </button>
                <button
                  onClick={() => setChartType('pie')}
                  className={`p-2 rounded transition-smooth ${chartType === 'pie' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  <Icon name="PieChart" size={16} />
                </button>
              </div>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'bar' ? (
                  <BarChart data={currentData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis 
                      dataKey={dataView === 'elements' ? 'name' : 'category'}
                      tick={{ fontSize: 12 }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      className="text-muted-foreground"
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      className="text-muted-foreground"
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar 
                      dataKey="usage" 
                      fill="#2563EB"
                      name="Usage Count"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                ) : (
                  <PieChart>
                    <Pie
                      data={currentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={renderLabel}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="usage"
                    >
                      {currentData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                  </PieChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Stats Panel */}
        <div className="space-y-6">
          {/* Summary Stats */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-semibold text-foreground mb-4">Usage Summary</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                <div>
                  <div className="text-xs text-muted-foreground">Total Usage</div>
                  <div className="text-lg font-semibold text-foreground">
                    {currentData?.reduce((sum, item) => sum + item?.usage, 0)?.toLocaleString()}
                  </div>
                </div>
                <Icon name="TrendingUp" size={24} className="text-primary" />
              </div>

              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                <div>
                  <div className="text-xs text-muted-foreground">Top Item</div>
                  <div className="text-sm font-medium text-foreground">
                    {currentData?.[0]?.name || currentData?.[0]?.category}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {currentData?.[0]?.usage?.toLocaleString()} uses
                  </div>
                </div>
                <Icon name="Award" size={24} className="text-success" />
              </div>

              <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                <div>
                  <div className="text-xs text-muted-foreground">Categories</div>
                  <div className="text-lg font-semibold text-foreground">
                    {dataView === 'elements' 
                      ? new Set(data?.topElementsByUsage?.map(item => item?.category))?.size
                      : data?.categoryBreakdown?.length
                    }
                  </div>
                </div>
                <Icon name="Layers" size={24} className="text-accent" />
              </div>
            </div>
          </div>

          {/* Top Items List */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-semibold text-foreground mb-4">
              Top {dataView === 'elements' ? 'Elements' : 'Categories'}
            </h4>
            <div className="space-y-3">
              {currentData?.slice(0, 5)?.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-smooth">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}></div>
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {item?.name || item?.category}
                      </div>
                      {item?.category && dataView === 'elements' && (
                        <div className="text-xs text-muted-foreground">{item?.category}</div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground">
                      {item?.usage?.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item?.percentage}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="text-md font-semibold text-foreground mb-4">Quick Actions</h4>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                iconName="FileText"
                iconPosition="left"
                onClick={() => alert('Generate detailed report functionality would be implemented here')}
              >
                Generate Report
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                iconName="Bell"
                iconPosition="left"
                onClick={() => alert('Setup usage alerts functionality would be implemented here')}
              >
                Setup Alerts
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                iconName="Calendar"
                iconPosition="left"
                onClick={() => alert('Schedule report functionality would be implemented here')}
              >
                Schedule Report
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Detailed Table */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-6 border-b border-border">
          <h4 className="text-md font-semibold text-foreground">Detailed Breakdown</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Complete usage statistics for all {dataView === 'elements' ? 'elements' : 'categories'}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Rank</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  {dataView === 'elements' ? 'Element' : 'Category'}
                </th>
                {dataView === 'elements' && (
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                )}
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Usage Count</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Percentage</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Trend</th>
              </tr>
            </thead>
            <tbody>
              {currentData?.map((item, index) => (
                <tr key={index} className="border-b border-border hover:bg-muted/20 transition-smooth">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">#{index + 1}</span>
                      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}></div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-foreground">
                      {item?.name || item?.category}
                    </span>
                  </td>
                  {dataView === 'elements' && (
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-full">
                        {item?.category}
                      </span>
                    </td>
                  )}
                  <td className="py-3 px-4">
                    <span className="text-sm font-medium text-foreground">
                      {item?.usage?.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${item?.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-muted-foreground">{item?.percentage}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="TrendingUp" size={14} className="text-success" />
                      <span className="text-xs text-success">+12%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsageBreakdownCharts;