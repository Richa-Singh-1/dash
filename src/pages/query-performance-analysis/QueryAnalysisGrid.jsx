import React, { useState, useMemo } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';

const QueryAnalysisGrid = ({ queries, onViewPlan, onOptimize }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('avgDuration');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterThreshold, setFilterThreshold] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const thresholdOptions = [
    { value: 'all', label: 'All Queries' },
    { value: 'slow', label: 'Slow (>1s)' },
    { value: 'medium', label: 'Medium (500ms-1s)' },
    { value: 'fast', label: 'Fast (<500ms)' }
  ];

  const filteredAndSortedQueries = useMemo(() => {
    let filtered = queries?.filter(query => {
      const matchesSearch = query?.statement?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           query?.database?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      
      let matchesThreshold = true;
      if (filterThreshold === 'slow') matchesThreshold = query?.avgDuration > 1000;
      else if (filterThreshold === 'medium') matchesThreshold = query?.avgDuration >= 500 && query?.avgDuration <= 1000;
      else if (filterThreshold === 'fast') matchesThreshold = query?.avgDuration < 500;

      return matchesSearch && matchesThreshold;
    });

    filtered?.sort((a, b) => {
      const aVal = a?.[sortField];
      const bVal = b?.[sortField];
      const multiplier = sortDirection === 'asc' ? 1 : -1;
      
      if (typeof aVal === 'string') {
        return aVal?.localeCompare(bVal) * multiplier;
      }
      return (aVal - bVal) * multiplier;
    });

    return filtered;
  }, [queries, searchTerm, sortField, sortDirection, filterThreshold]);

  const paginatedQueries = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedQueries?.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedQueries, currentPage]);

  const totalPages = Math.ceil(filteredAndSortedQueries?.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const formatDuration = (ms) => {
    if (ms >= 1000) {
      return `${(ms / 1000)?.toFixed(2)}s`;
    }
    return `${ms}ms`;
  };

  const getPerformanceColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getPerformanceBg = (score) => {
    if (score >= 80) return 'bg-success/10';
    if (score >= 60) return 'bg-warning/10';
    return 'bg-error/10';
  };

  const SortableHeader = ({ field, children }) => (
    <th 
      className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer hover:bg-muted/50 transition-smooth"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortField === field && (
          <Icon 
            name={sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
            size={14} 
          />
        )}
      </div>
    </th>
  );

  return (
    <div className="bg-card rounded-lg border border-border shadow-elevation-1">
      {/* Header with filters */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Detailed Query Analysis</h3>
            <p className="text-sm text-muted-foreground">
              {filteredAndSortedQueries?.length} queries found
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <Input
              type="search"
              placeholder="Search queries or databases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full sm:w-64"
            />
            
            <Select
              options={thresholdOptions}
              value={filterThreshold}
              onChange={setFilterThreshold}
              placeholder="Filter by performance"
              className="w-full sm:w-48"
            />
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <SortableHeader field="statement">SQL Statement</SortableHeader>
              <SortableHeader field="database">Database</SortableHeader>
              <SortableHeader field="executions">Executions</SortableHeader>
              <SortableHeader field="avgDuration">Avg Duration</SortableHeader>
              <SortableHeader field="cpuUsage">CPU Usage</SortableHeader>
              <SortableHeader field="memoryUsage">Memory</SortableHeader>
              <SortableHeader field="optimizationScore">Score</SortableHeader>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedQueries?.map((query) => (
              <tr key={query?.id} className="hover:bg-muted/30 transition-smooth">
                <td className="px-4 py-4">
                  <div className="max-w-xs">
                    <p className="text-sm font-medium text-foreground truncate" title={query?.statement}>
                      {query?.statement}
                    </p>
                    <p className="text-xs text-muted-foreground">{query?.queryType}</p>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm text-foreground">{query?.database}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm text-foreground">{query?.executions?.toLocaleString()}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm font-medium text-foreground">
                    {formatDuration(query?.avgDuration)}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-12 bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${query?.cpuUsage}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">{query?.cpuUsage}%</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm text-foreground">{query?.memoryUsage}MB</span>
                </td>
                <td className="px-4 py-4">
                  <div className={`inline-flex px-2 py-1 rounded text-xs font-medium ${getPerformanceBg(query?.optimizationScore)} ${getPerformanceColor(query?.optimizationScore)}`}>
                    {query?.optimizationScore}%
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={() => onViewPlan(query)}
                      title="View Query Plan"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Zap"
                      onClick={() => onOptimize(query)}
                      title="Optimize Query"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Bookmark"
                      title="Bookmark Query"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredAndSortedQueries?.length)} of {filteredAndSortedQueries?.length} results
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="ChevronLeft"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </Button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const page = i + 1;
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </Button>
                  );
                })}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                iconName="ChevronRight"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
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

export default QueryAnalysisGrid;