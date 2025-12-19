import React, { useState } from 'react';
import OverviewTab from "./OverviewTab";
import OptimizationTab from "./OptimizationTab";
import { TrendingUpIcon, DollarIcon, TargetIcon } from './icons';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  // ===== DATA CHANNEL =====
  const channelData = [
    {
      channel: 'TV',
      budget: 220,
      spend: 220,
      revenue: 660,
      roi: 300,
      color: '#00843D'
    },
    {
      channel: 'TikTok',
      budget: 176,
      spend: 175.95,
      revenue: 615.83,
      roi: 350,
      color: '#000000'
    },
    {
      channel: 'Facebook',
      budget: 132,
      spend: 132,
      revenue: 343.2,
      roi: 260,
      color: '#1877F2'
    },
    {
      channel: 'YouTube',
      budget: 176,
      spend: 176,
      revenue: 422.4,
      roi: 240,
      color: '#FF0000'
    },
    {
      channel: 'Display Ads',
      budget: 88,
      spend: 87.8,
      revenue: 140.48,
      roi: 160,
      color: '#4285F4'
    },
    {
      channel: 'Others',
      budget: 88,
      spend: 88,
      revenue: 123.2,
      roi: 140,
      color: '#95A5A6'
    }
  ];

  // ===== DATA MONTHLY TREND =====
  const monthlyTrend = [
    { month: 'Jan', tv: 18, tiktok: 14, facebook: 10, youtube: 12 },
    { month: 'Feb', tv: 19, tiktok: 15, facebook: 11, youtube: 13 },
    { month: 'Mar', tv: 20, tiktok: 16, facebook: 12, youtube: 15 },
    { month: 'Apr', tv: 19, tiktok: 17, facebook: 11, youtube: 14 },
    { month: 'May', tv: 21, tiktok: 18, facebook: 13, youtube: 16 },
    { month: 'Jun', tv: 22, tiktok: 19, facebook: 12, youtube: 17 },
    { month: 'Jul', tv: 20, tiktok: 18, facebook: 11, youtube: 15 },
    { month: 'Aug', tv: 23, tiktok: 20, facebook: 14, youtube: 18 },
    { month: 'Sep', tv: 22, tiktok: 19, facebook: 13, youtube: 16 },
    { month: 'Oct', tv: 24, tiktok: 21, facebook: 15, youtube: 19 },
    { month: 'Nov', tv: 23, tiktok: 20, facebook: 14, youtube: 17 },
    { month: 'Dec', tv: 25, tiktok: 22, facebook: 16, youtube: 20 }
  ];

  // ===== DATA BUDGET COMPARISON =====
  const budgetComparison = [
    {
      allocation: 'Current',
      tv: 220,
      tiktok: 176,
      facebook: 132,
      youtube: 176,
      display: 88,
      others: 88
    },
    {
      allocation: 'Optimized',
      tv: 200,
      tiktok: 200,
      facebook: 100,
      youtube: 150,
      display: 120,
      others: 110
    },
    {
      allocation: 'Aggressive',
      tv: 180,
      tiktok: 250,
      facebook: 80,
      youtube: 140,
      display: 130,
      others: 100
    }
  ];

  // ===== KPI METRICS =====
  const kpiMetrics = [
    {
      label: 'Total Budget',
      value: '880B VNĐ',
      Icon: DollarIcon,
      color: 'bg-blue-500',
      change: '+11%'
    },
    {
      label: 'Total Spend',
      value: '879.75B VNĐ',
      Icon: TargetIcon,
      color: 'bg-green-500',
      change: '99.97%'
    },
    {
      label: 'Overall ROI',
      value: '201%',
      Icon: TrendingUpIcon,
      color: 'bg-purple-500',
      change: '-5pp'
    },
    {
      label: 'Total Revenue',
      value: '2,566B VNĐ',
      Icon: DollarIcon,
      color: 'bg-orange-500',
      change: '+15%'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '1.5rem', background: '#f8fafc' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }} className="dashboard-container">

        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Vinamilk Marketing Dashboard</h1>
          <p className="dashboard-subtitle">Multi-Channel Performance Analytics</p>
        </div>

        {/* Tabs */}
        <div className="tab-container">
          <button
            onClick={() => setActiveTab('overview')}
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          >
            📊 Channel Overview
          </button>
          <button
            onClick={() => setActiveTab('optimization')}
            className={`tab-button ${activeTab === 'optimization' ? 'active' : ''}`}
          >
            🎯 Budget Optimization
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '1.5rem' }}>
          {activeTab === 'overview' && (
            <OverviewTab
              channelData={channelData}
              kpiMetrics={kpiMetrics}
              monthlyTrend={monthlyTrend}
            />
          )}

          {activeTab === 'optimization' && (
            <OptimizationTab budgetComparison={budgetComparison} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;