import React, { useState } from 'react';
import Icon from '../../components/AppIcon';

const DatabaseSummaryTable = () => {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterStatus, setFilterStatus] = useState('all');

  const databases = [
    {
      id: 'prod-main',
      name: 'Production Main',
      type: 'PostgreSQL',
      version: '14.9',
      status: 'healthy',
      connections: 245,
      maxConnections: 500,
      cpuUsage: 45,
      memoryUsage: 68,
      diskUsage: 72,
      responseTime: 12,
      throughput: 1250,
      uptime: 99.9,
      lastBackup: new Date(Date.now() - 86400000)
    },
    {
      id: 'prod-analytics',
      name: 'Production Analytics',
      type: 'MySQL',
      version: '8.0.34',
      status: 'warning',
      connections: 180,
      maxConnections: 300,
      cpuUsage: 78,
      memoryUsage: 85,
      diskUsage: 45,
      responseTime: 28,
      throughput: 890,
      uptime: 98.7,
      lastBackup: new Date(Date.now() - 172800000)
    },
    {
      id: 'staging',
      name: 'Staging Environment',
      type: 'PostgreSQL',
      version: '14.9',
      status: 'healthy',
      connections: 45,
      maxConnections: 200,
      cpuUsage: 25,
      memoryUsage: 42,
      diskUsage: 38,
      responseTime: 8,
      throughput: 320,
      uptime: 99.5,
      lastBackup: new Date(Date.now() - 43200000)
    },
    {
      id: 'dev',
      name: 'Development',
      type: 'MongoDB',
      version: '6.0.8',
      status: 'critical',
      connections: 25,
      maxConnections: 100,
      cpuUsage: 92,
      memoryUsage: 95,
      diskUsage: 88,
      responseTime: 156,
      throughput: 125,
      uptime: 95.2,
      lastBackup: new Date(Date.now() - 259200000)
    },
    {
      id: 'backup',
      name: 'Backup Server',
      type: 'PostgreSQL',
      version: '14.9',
      status: 'healthy',
      connections: 5,
      maxConnections: 50,
      cpuUsage: 15,
      memoryUsage: 28,
      diskUsage: 65,
      responseTime: 4,
      throughput: 50,
      uptime: 100,
      lastBackup: new Date(Date.now() - 21600000)
    }
  ];

  const getStatusConfig = (status) => {
    switch (status) {
      case 'healthy':
        return { color: 'text-success', bg: 'bg-success/10', label: 'Healthy' };
      case 'warning':
        return { color: 'text-warning', bg: 'bg-warning/10', label: 'Warning' };
      case 'critical':
        return { color: 'text-error', bg: 'bg-error/10', label: 'Critical' };
      default:
        return { color: 'text-muted-foreground', bg: 'bg-muted', label: 'Unknown' };
    }
  };

  const getUsageColor = (usage) => {
    if (usage >= 90) return 'text-error';
    if (usage >= 70) return 'text-warning';
    return 'text-success';
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedData = databases?.filter(db => filterStatus === 'all' || db?.status === filterStatus)?.sort((a, b) => {
      let aValue = a?.[sortField];
      let bValue = b?.[sortField];
      
      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Type', 'Status', 'CPU %', 'Memory %', 'Disk %', 'Response Time', 'Throughput', 'Uptime %'];
    const csvData = filteredAndSortedData?.map(db => [
      db?.name,
      `${db?.type} ${db?.version}`,
      db?.status,
      db?.cpuUsage,
      db?.memoryUsage,
      db?.diskUsage,
      `${db?.responseTime}ms`,
      `${db?.throughput} req/s`,
      db?.uptime
    ]);
    
    const csvContent = [headers, ...csvData]?.map(row => row?.join(','))?.join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `database-summary-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Database Summary</h3>
          <p className="text-sm text-muted-foreground">Comprehensive overview of all monitored databases</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e?.target?.value)}
            className="px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Status</option>
            <option value="healthy">Healthy</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </select>
          
          <button
            onClick={exportToCSV}
            className="flex items-center space-x-2 px-3 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-smooth"
          >
            <Icon name="Download" size={16} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Database</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Status</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Connections</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('cpuUsage')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>CPU %</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('memoryUsage')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Memory %</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('responseTime')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Response</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('throughput')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Throughput</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('uptime')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Uptime</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedData?.map((db) => {
              const statusConfig = getStatusConfig(db?.status);
              
              return (
                <tr key={db?.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-foreground">{db?.name}</div>
                      <div className="text-xs text-muted-foreground">{db?.type} {db?.version}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig?.bg} ${statusConfig?.color}`}>
                      {statusConfig?.label}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-foreground">{db?.connections}/{db?.maxConnections}</div>
                    <div className="text-xs text-muted-foreground">
                      {Math.round((db?.connections / db?.maxConnections) * 100)}% used
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${getUsageColor(db?.cpuUsage)}`}>
                      {db?.cpuUsage}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${getUsageColor(db?.memoryUsage)}`}>
                      {db?.memoryUsage}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-foreground font-medium">{db?.responseTime}ms</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-foreground font-medium">{db?.throughput}</span>
                    <span className="text-xs text-muted-foreground ml-1">req/s</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-foreground font-medium">{db?.uptime}%</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <button className="text-primary hover:text-primary/80 transition-smooth">
                        <Icon name="Eye" size={16} />
                      </button>
                      <button className="text-muted-foreground hover:text-foreground transition-smooth">
                        <Icon name="Settings" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {filteredAndSortedData?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Database" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No databases found matching the current filter.</p>
        </div>
      )}
    </div>
  );
};

export default DatabaseSummaryTable;