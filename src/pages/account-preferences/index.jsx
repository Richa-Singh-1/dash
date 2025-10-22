import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

import { Checkbox } from '../../components/ui/Checkbox';
import Icon from '../../components/AppIcon';

const AccountPreferences = () => {
  const navigate = useNavigate();
  
  // Theme Management
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app-theme') || 'light';
  });
  
  // Notification Preferences
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [maintenanceAlerts, setMaintenanceAlerts] = useState(true);
  const [performanceAlerts, setPerformanceAlerts] = useState(true);
  
  // Dashboard Preferences
  const [autoRefresh, setAutoRefresh] = useState('1m');
  const [defaultTimeRange, setDefaultTimeRange] = useState('1h');
  const [compactMode, setCompactMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  
  // Account Settings
  const [timezone, setTimezone] = useState('UTC');
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY');
  const [language, setLanguage] = useState('en');

  // Theme Options
  const themeOptions = [
    { value: 'light', label: '☀️ Light Theme' },
    { value: 'dark', label: '🌙 Dark Theme' },
    { value: 'auto', label: '🔄 Auto (System)' }
  ];

  // Other Options
  const autoRefreshOptions = [
    { value: 'off', label: 'Disabled' },
    { value: '30s', label: '30 seconds' },
    { value: '1m', label: '1 minute' },
    { value: '5m', label: '5 minutes' },
    { value: '15m', label: '15 minutes' }
  ];

  const timeRangeOptions = [
    { value: '15m', label: '15 minutes' },
    { value: '1h', label: '1 hour' },
    { value: '6h', label: '6 hours' },
    { value: '24h', label: '24 hours' },
    { value: '7d', label: '7 days' }
  ];

  const timezoneOptions = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'EST (Eastern Time)' },
    { value: 'America/Chicago', label: 'CST (Central Time)' },
    { value: 'America/Denver', label: 'MST (Mountain Time)' },
    { value: 'America/Los_Angeles', label: 'PST (Pacific Time)' },
    { value: 'Europe/London', label: 'GMT (Greenwich Mean Time)' },
    { value: 'Europe/Paris', label: 'CET (Central European Time)' },
    { value: 'Asia/Tokyo', label: 'JST (Japan Standard Time)' },
    { value: 'Asia/Shanghai', label: 'CST (China Standard Time)' }
  ];

  const dateFormatOptions = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (UK)' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
    { value: 'DD.MM.YYYY', label: 'DD.MM.YYYY (DE)' }
  ];

  const languageOptions = [
    { value: 'en', label: '🇺🇸 English' },
    { value: 'es', label: '🇪🇸 Spanish' },
    { value: 'fr', label: '🇫🇷 French' },
    { value: 'de', label: '🇩🇪 German' },
    { value: 'ja', label: '🇯🇵 Japanese' },
    { value: 'zh', label: '🇨🇳 Chinese' }
  ];

  // Apply theme changes
  useEffect(() => {
    const applyTheme = (selectedTheme) => {
      if (selectedTheme === 'auto') {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)')?.matches;
        selectedTheme = systemPrefersDark ? 'dark' : 'light';
      }
      
      if (selectedTheme === 'dark') {
        document.documentElement?.classList?.add('dark');
      } else {
        document.documentElement?.classList?.remove('dark');
      }
    };

    applyTheme(theme);
    localStorage.setItem('app-theme', theme);

    // Listen for system theme changes when auto is selected
    if (theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme('auto');
      mediaQuery?.addEventListener('change', handleChange);
      return () => mediaQuery?.removeEventListener('change', handleChange);
    }
  }, [theme]);

  const handleSavePreferences = () => {
    // Save all preferences to localStorage or send to API
    const preferences = {
      theme,
      emailNotifications,
      pushNotifications,
      maintenanceAlerts,
      performanceAlerts,
      autoRefresh,
      defaultTimeRange,
      compactMode,
      highContrast,
      timezone,
      dateFormat,
      language
    };

    localStorage.setItem('user-preferences', JSON.stringify(preferences));
    
    // Show success message or redirect
    alert('Preferences saved successfully!');
  };

  const handleResetToDefaults = () => {
    if (confirm('Are you sure you want to reset all preferences to default values?')) {
      setTheme('light');
      setEmailNotifications(true);
      setPushNotifications(true);
      setMaintenanceAlerts(true);
      setPerformanceAlerts(true);
      setAutoRefresh('1m');
      setDefaultTimeRange('1h');
      setCompactMode(false);
      setHighContrast(false);
      setTimezone('UTC');
      setDateFormat('MM/DD/YYYY');
      setLanguage('en');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Account Preferences</h1>
              <p className="text-muted-foreground">
                Customize your experience and manage your account settings
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate(-1)}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Back
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Appearance Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon name="Palette" size={20} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Appearance</h2>
                  <p className="text-sm text-muted-foreground">Customize the look and feel</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Theme"
                  options={themeOptions}
                  value={theme}
                  onChange={setTheme}
                  placeholder="Select theme"
                />

                <div className="space-y-4">
                  <Checkbox
                    id="compact-mode"
                    checked={compactMode}
                    onChange={setCompactMode}
                    label="Compact Mode"
                    description="Reduce spacing and padding for more information density"
                  />
                  
                  <Checkbox
                    id="high-contrast"
                    checked={highContrast}
                    onChange={setHighContrast}
                    label="High Contrast"
                    description="Increase contrast for better accessibility"
                  />
                </div>
              </div>
            </div>

            {/* Dashboard Settings */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Icon name="Monitor" size={20} className="text-accent" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Dashboard</h2>
                  <p className="text-sm text-muted-foreground">Configure dashboard behavior</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Auto Refresh"
                  options={autoRefreshOptions}
                  value={autoRefresh}
                  onChange={setAutoRefresh}
                  placeholder="Select refresh rate"
                />

                <Select
                  label="Default Time Range"
                  options={timeRangeOptions}
                  value={defaultTimeRange}
                  onChange={setDefaultTimeRange}
                  placeholder="Select time range"
                />
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-warning/10 rounded-lg">
                  <Icon name="Bell" size={20} className="text-warning" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
                  <p className="text-sm text-muted-foreground">Manage your alert preferences</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Checkbox
                    id="email-notifications"
                    checked={emailNotifications}
                    onChange={setEmailNotifications}
                    label="Email Notifications"
                    description="Receive alerts via email"
                  />
                  
                  <Checkbox
                    id="push-notifications"
                    checked={pushNotifications}
                    onChange={setPushNotifications}
                    label="Push Notifications"
                    description="Browser push notifications"
                  />
                </div>

                <div className="space-y-4">
                  <Checkbox
                    id="maintenance-alerts"
                    checked={maintenanceAlerts}
                    onChange={setMaintenanceAlerts}
                    label="Maintenance Alerts"
                    description="System maintenance notifications"
                  />
                  
                  <Checkbox
                    id="performance-alerts"
                    checked={performanceAlerts}
                    onChange={setPerformanceAlerts}
                    label="Performance Alerts"
                    description="Database performance warnings"
                  />
                </div>
              </div>
            </div>

            {/* Localization */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-success/10 rounded-lg">
                  <Icon name="Globe" size={20} className="text-success" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">Localization</h2>
                  <p className="text-sm text-muted-foreground">Regional and language settings</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Select
                  label="Language"
                  options={languageOptions}
                  value={language}
                  onChange={setLanguage}
                  placeholder="Select language"
                />

                <Select
                  label="Timezone"
                  options={timezoneOptions}
                  value={timezone}
                  onChange={setTimezone}
                  placeholder="Select timezone"
                />

                <Select
                  label="Date Format"
                  options={dateFormatOptions}
                  value={dateFormat}
                  onChange={setDateFormat}
                  placeholder="Select format"
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  variant="primary"
                  size="default"
                  className="w-full"
                  onClick={handleSavePreferences}
                  iconName="Save"
                  iconPosition="left"
                >
                  Save Preferences
                </Button>

                <Button
                  variant="outline"
                  size="default"
                  className="w-full"
                  onClick={handleResetToDefaults}
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Reset to Defaults
                </Button>
              </div>
            </div>

            {/* Theme Preview */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Theme Preview</h3>
              <div className="space-y-3">
                <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Primary Color</span>
                  </div>
                </div>
                
                <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Success Color</span>
                  </div>
                </div>
                
                <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Warning Color</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-muted/50 border border-border rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <Icon name="Lightbulb" size={16} className="text-warning mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-1">Pro Tips</h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Use auto theme to match your system</li>
                    <li>• Enable compact mode for more data</li>
                    <li>• Set appropriate refresh rates to save bandwidth</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AccountPreferences;