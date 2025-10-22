import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const DatabaseInstancesGrid = () => {
  const [instances, setInstances] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'healthScore', direction: 'desc' });
  const [selectedInstances, setSelectedInstances] = useState(new Set());

  const mockInstances = [
    {
      id: 'db-001',
      name: 'prod-main-primary',
      type: 'PostgreSQL',
      version: '14.9',
      environment: 'Production',
      status: 'healthy',
      healthScore: 98,
      lastCheck: new Date(Date.now() - 120000),
      uptime: '45d 12h 30m',
      connections: { current: 45, max: 100 },
      cpu: 23.5,
      memory: 67.2,
      diskSpace: { used: 1.2, total: 2.0 },
      replicationLag: 0.8,
      location: 'us-east-1a',
      alerts: 0
    },
    {
      id: 'db-002',
      name: 'prod-main-replica',
      type: 'PostgreSQL',
      version: '14.9',
      environment: 'Production',
      status: 'warning',
      healthScore: 76,
      lastCheck: new Date(Date.now() - 180000),
      uptime: '45d 12h 25m',
      connections: { current: 78, max: 100 },
      cpu: 45.8,
      memory: 82.1,
      diskSpace: { used: 1.8, total: 2.0 },
      replicationLag: 12.3,
      location: 'us-east-1b',
      alerts: 2
    },
    {
      id: 'db-003',
      name: 'prod-analytics',
      type: 'MySQL',
      version: '8.0.34',
      environment: 'Production',
      status: 'critical',
      healthScore: 45,
      lastCheck: new Date(Date.now() - 300000),
      uptime: '23d 8h 15m',
      connections: { current: 95, max: 100 },
      cpu: 89.2,
      memory: 94.5,
      diskSpace: { used: 3.8, total: 4.0 },
      replicationLag: 45.7,
      location: 'us-west-2a',
      alerts: 5
    },
    {
      id: 'db-004',
      name: 'staging-main',
      type: 'PostgreSQL',
      version: '14.9',
      environment: 'Staging',
      status: 'healthy',
      healthScore: 92,
      lastCheck: new Date(Date.now() - 90000),
      uptime: '12d 4h 45m',
      connections: { current: 12, max: 50 },
      cpu: 15.3,
      memory: 34.7,
      diskSpace: { used: 0.5, total: 1.0 },
      replicationLag: 2.1,
      location: 'us-east-1c',
      alerts: 0
    },
    {
      id: 'db-005',
      name: 'dev-sandbox',
      type: 'MySQL',
      version: '8.0.34',
      environment: 'Development',
      status: 'healthy',
      healthScore: 88,
      lastCheck: new Date(Date.now() - 60000),
      uptime: '3d 14h 22m',
      connections: { current: 8, max: 25 },
      cpu: 12.1,
      memory: 28.9,
      diskSpace: { used: 0.2, total: 0.5 },
      replicationLag: 1.5,
      location: 'us-west-2b',
      alerts: 1
    },
    {
      id: 'db-006',
      name: 'cache-redis-cluster',
      type: 'Redis',
      version: '7.0.12',
      environment: 'Production',
      status: 'warning',
      healthScore: 72,
      lastCheck: new Date(Date.now() - 240000),
      uptime: '67d 2h 18m',
      connections: { current: 156, max: 200 },
      cpu: 34.6,
      memory: 78.3,
      diskSpace: { used: 0.8, total: 1.0 },
      replicationLag: 0,
      location: 'us-east-1a',
      alerts: 1
    }
  ];

  useEffect(() => {
    setInstances(mockInstances);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'text-success bg-green-50 border-green-200';
      case 'warning':
        return 'text-warning bg-amber-50 border-amber-200';
      case 'critical':
        return 'text-error bg-red-50 border-red-200';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getHealthScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-error';
  };

  const formatUptime = (uptime) => {
    return uptime;
  };

  const formatLastCheck = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelectInstance = (instanceId) => {
    const newSelected = new Set(selectedInstances);
    if (newSelected?.has(instanceId)) {
      newSelected?.delete(instanceId);
    } else {
      newSelected?.add(instanceId);
    }
    setSelectedInstances(newSelected);
  };

  const filteredInstances = instances?.filter(instance =>
    instance?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    instance?.type?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    instance?.environment?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const handleSelectAll = () => {
    if (selectedInstances?.size === filteredInstances?.length) {
      setSelectedInstances(new Set());
    } else {
      setSelectedInstances(new Set(filteredInstances.map(instance => instance.id)));
    }
  };

  const sortedInstances = [...filteredInstances]?.sort((a, b) => {
    const aValue = a?.[sortConfig?.key];
    const bValue = b?.[sortConfig?.key];
    
    if (aValue < bValue) {
      return sortConfig?.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig?.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const getSortIcon = (key) => {
    if (sortConfig?.key !== key) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Database Instances</h3>
            <p className="text-sm text-muted-foreground">Monitor individual database health and performance metrics</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mt-4 lg:mt-0">
            <Input
              type="search"
              placeholder="Search instances..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-64"
            />
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4">
                <input
                  type="checkbox"
                  checked={selectedInstances?.size === filteredInstances?.length && filteredInstances?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Instance</span>
                  <Icon name={getSortIcon('name')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Status</span>
                  <Icon name={getSortIcon('status')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('healthScore')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Health Score</span>
                  <Icon name={getSortIcon('healthScore')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="text-sm font-medium text-foreground">Resources</span>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('lastCheck')}
                  className="flex items-center space-x-2 text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  <span>Last Check</span>
                  <Icon name={getSortIcon('lastCheck')} size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="text-sm font-medium text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedInstances?.map((instance) => (
              <tr key={instance?.id} className="border-b border-border hover:bg-muted/50 transition-smooth">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedInstances?.has(instance?.id)}
                    onChange={() => handleSelectInstance(instance?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div>
                    <div className="font-medium text-foreground">{instance?.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {instance?.type} {instance?.version} • {instance?.environment}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center mt-1">
                      <Icon name="MapPin" size={12} className="mr-1" />
                      {instance?.location}
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(instance?.status)}`}>
                      {instance?.status?.charAt(0)?.toUpperCase() + instance?.status?.slice(1)}
                    </span>
                    {instance?.alerts > 0 && (
                      <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                        {instance?.alerts} alerts
                      </span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <span className={`text-lg font-semibold ${getHealthScoreColor(instance?.healthScore)}`}>
                      {instance?.healthScore}
                    </span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${instance?.healthScore >= 90 ? 'bg-success' : instance?.healthScore >= 70 ? 'bg-warning' : 'bg-error'}`}
                        style={{ width: `${instance?.healthScore}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">CPU:</span>
                      <span className="font-medium">{instance?.cpu?.toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Memory:</span>
                      <span className="font-medium">{instance?.memory?.toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Connections:</span>
                      <span className="font-medium">{instance?.connections?.current}/{instance?.connections?.max}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Disk:</span>
                      <span className="font-medium">{instance?.diskSpace?.used?.toFixed(1)}/{instance?.diskSpace?.total?.toFixed(1)}TB</span>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div>
                    <div className="text-sm text-foreground">{formatLastCheck(instance?.lastCheck)}</div>
                    <div className="text-xs text-muted-foreground">Uptime: {formatUptime(instance?.uptime)}</div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" iconName="Activity" title="View Details" />
                    <Button variant="ghost" size="sm" iconName="Settings" title="Configure" />
                    <Button variant="ghost" size="sm" iconName="MoreHorizontal" title="More Actions" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sortedInstances?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Database" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">No instances found</h4>
          <p className="text-muted-foreground">Try adjusting your search criteria or check back later.</p>
        </div>
      )}
    </div>
  );
};

export default DatabaseInstancesGrid;