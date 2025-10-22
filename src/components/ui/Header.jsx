import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';
import Icon from '../AppIcon';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    {
      path: '/',
      label: 'Overview',
      icon: 'Home'
    },
    {
      path: '/query-performance-analysis',
      label: 'Query Analysis',
      icon: 'BarChart3'
    },
    {
      path: '/database-health-monitor',
      label: 'Health Monitor',
      icon: 'Activity'
    },
    {
      path: '/usage-analytics-dashboard',
      label: 'Usage Analytics',
      icon: 'TrendingUp'
    },
    {
      path: '/database-monitoring',
      label: 'DB Monitoring',
      icon: 'Database'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Database" size={20} className="text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">DatabaseOps</h1>
                <p className="text-xs text-muted-foreground">Monitoring & Analytics</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => navigate(item?.path)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                  isActivePath(item?.path)
                    ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              iconName="Bell"
              title="Notifications"
              onClick={() => alert('Notifications feature would be implemented here')}
            />

            {/* Settings/Preferences */}
            <Button
              variant="ghost"
              size="sm"
              iconName="Settings"
              title="Account Preferences"
              onClick={() => navigate('/account-preferences')}
            />

            {/* Help */}
            <Button
              variant="ghost"
              size="sm"
              iconName="HelpCircle"
              title="Help & Documentation"
              onClick={() => alert('Help documentation would be implemented here')}
            />

            {/* User Menu */}
            <div className="flex items-center space-x-2 pl-3 border-l border-border">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <Icon name="User" size={16} className="text-muted-foreground" />
              </div>
              <div className="hidden lg:block">
                <div className="text-sm font-medium text-foreground">Admin User</div>
                <div className="text-xs text-muted-foreground">admin@example.com</div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              iconName="Menu"
              onClick={() => alert('Mobile menu would be implemented here')}
            />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-border bg-muted/20">
        <div className="container mx-auto px-6 py-2">
          <div className="flex items-center space-x-1 overflow-x-auto">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => navigate(item?.path)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-smooth ${
                  isActivePath(item?.path)
                    ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon name={item?.icon} size={14} />
                <span>{item?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;