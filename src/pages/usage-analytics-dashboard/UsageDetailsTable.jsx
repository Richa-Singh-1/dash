import React, { useState, useMemo } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';

const UsageDetailsTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filterDatabase, setFilterDatabase] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const usageData = [
    {
      id: 1,
      database: "prod-main-db",
      application: "E-commerce Platform",
      connections: 1247,
      queries: 8950,
      dataTransfer: 234.7,
      cpuUsage: 67.8,
      memoryUsage: 78.4,
      responseTime: 245,
      errorRate: 0.02,
      status: "healthy",
      lastActivity: "2024-10-22 06:14:23"
    },
    {
      id: 2,
      database: "prod-analytics-db",
      application: "Business Intelligence",
      connections: 892,
      queries: 12400,
      dataTransfer: 456.8,
      cpuUsage: 84.2,
      memoryUsage: 91.3,
      responseTime: 189,
      errorRate: 0.01,
      status: "warning",
      lastActivity: "2024-10-22 06:13:45"
    },
    {
      id: 3,
      database: "staging-db",
      application: "Testing Environment",
      connections: 234,
      queries: 3200,
      dataTransfer: 89.3,
      cpuUsage: 34.5,
      memoryUsage: 45.2,
      responseTime: 156,
      errorRate: 0.05,
      status: "healthy",
      lastActivity: "2024-10-22 06:12:10"
    },
    {
      id: 4,
      database: "dev-db",
      application: "Development",
      connections: 156,
      queries: 1890,
      dataTransfer: 45.2,
      cpuUsage: 23.1,
      memoryUsage: 32.8,
      responseTime: 298,
      errorRate: 0.08,
      status: "healthy",
      lastActivity: "2024-10-22 06:11:33"
    },
    {
      id: 5,
      database: "prod-cache-db",
      application: "Redis Cache",
      connections: 2103,
      queries: 25600,
      dataTransfer: 123.4,
      cpuUsage: 45.7,
      memoryUsage: 89.2,
      responseTime: 12,
      errorRate: 0.001,
      status: "excellent",
      lastActivity: "2024-10-22 06:15:01"
    },
    {
      id: 6,
      database: "backup-db",
      application: "Backup System",
      connections: 45,
      queries: 234,
      dataTransfer: 567.8,
      cpuUsage: 12.3,
      memoryUsage: 23.4,
      responseTime: 1234,
      errorRate: 0.00,
      status: "healthy",
      lastActivity: "2024-10-22 05:45:22"
    }
  ];

  const databaseOptions = [
    { value: 'all', label: 'All Databases' },
    { value: 'prod-main-db', label: 'Production Main' },
    { value: 'prod-analytics-db', label: 'Production Analytics' },
    { value: 'staging-db', label: 'Staging' },
    { value: 'dev-db', label: 'Development' },
    { value: 'prod-cache-db', label: 'Production Cache' },
    { value: 'backup-db', label: 'Backup System' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent':
        return 'text-success bg-success/10';
      case 'healthy':
        return 'text-success bg-success/10';
      case 'warning':
        return 'text-warning bg-warning/10';
      case 'critical':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent':
        return 'CheckCircle2';
      case 'healthy':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'critical':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedData = useMemo(() => {
    let filtered = usageData?.filter(item => {
      const matchesSearch = item?.database?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           item?.application?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesFilter = filterDatabase === 'all' || item?.database === filterDatabase;
      return matchesSearch && matchesFilter;
    });

    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [searchTerm, filterDatabase, sortConfig, usageData]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedData?.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedData, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedData?.length / itemsPerPage);

  const SortableHeader = ({ column, children }) => (
    <th 
      className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-muted/50 transition-smooth"
      onClick={() => handleSort(column)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortConfig?.key === column && (
          <Icon 
            name={sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
            size={14} 
          />
        )}
      </div>
    </th>
  );

  return (
    <div className="bg-card rounded-lg border border-border shadow-elevation-1">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Detailed Usage Statistics</h3>
            <p className="text-sm text-muted-foreground">Comprehensive database performance metrics</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" iconName="Filter">
              Advanced Filters
            </Button>
            <Button variant="outline" size="sm" iconName="Download">
              Export CSV
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Input
            type="search"
            placeholder="Search databases or applications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-80"
          />
          
          <Select
            options={databaseOptions}
            value={filterDatabase}
            onChange={setFilterDatabase}
            placeholder="Filter by database"
            className="w-48"
          />
          
          <div className="text-sm text-muted-foreground">
            Showing {paginatedData?.length} of {filteredAndSortedData?.length} results
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-muted/30">
            <tr>
              <SortableHeader column="database">Database</SortableHeader>
              <SortableHeader column="application">Application</SortableHeader>
              <SortableHeader column="connections">Connections</SortableHeader>
              <SortableHeader column="queries">Queries/Hour</SortableHeader>
              <SortableHeader column="dataTransfer">Data Transfer</SortableHeader>
              <SortableHeader column="cpuUsage">CPU %</SortableHeader>
              <SortableHeader column="memoryUsage">Memory %</SortableHeader>
              <SortableHeader column="responseTime">Response Time</SortableHeader>
              <SortableHeader column="status">Status</SortableHeader>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {paginatedData?.map((item) => (
              <tr key={item?.id} className="hover:bg-muted/20 transition-smooth">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                      <Icon name="Database" size={16} color="var(--color-primary)" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{item?.database}</div>
                      <div className="text-xs text-muted-foreground">{item?.lastActivity}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-foreground">{item?.application}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">{item?.connections?.toLocaleString()}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">{item?.queries?.toLocaleString()}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">{item?.dataTransfer} GB</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${item?.cpuUsage}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{item?.cpuUsage}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-muted rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full" 
                        style={{ width: `${item?.memoryUsage}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{item?.memoryUsage}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">{item?.responseTime}ms</div>
                  <div className="text-xs text-muted-foreground">{item?.errorRate}% error</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item?.status)}`}>
                    <Icon name={getStatusIcon(item?.status)} size={12} className="mr-1" />
                    {item?.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" iconName="Eye" title="View Details" />
                    <Button variant="ghost" size="sm" iconName="BarChart3" title="Analytics" />
                    <Button variant="ghost" size="sm" iconName="Settings" title="Configure" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                iconName="ChevronLeft"
              >
                Previous
              </Button>
              
              {[...Array(Math.min(5, totalPages))]?.map((_, index) => {
                const pageNum = index + 1;
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                  >
                    {pageNum}
                  </Button>
                );
              })}
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                iconName="ChevronRight"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsageDetailsTable;