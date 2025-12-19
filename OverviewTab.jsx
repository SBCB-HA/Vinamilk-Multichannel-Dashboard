import React from 'react';
import {
    BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';

function OverviewTab({ channelData, kpiMetrics, monthlyTrend }) {
    return (
        <div>
            {/* KPI Cards */}
            <div className="kpi-grid">
                {kpiMetrics.map((metric, idx) => (
                    <div key={idx} className="kpi-card">
                        <div className="kpi-header">
                            <div className={`kpi-icon ${metric.color}`} style={{ color: 'white' }}>
                                <metric.Icon />
                            </div>
                            <span className={`kpi-change ${metric.change.includes('-') ? 'negative' : 'positive'}`}>
                                {metric.change}
                            </span>
                        </div>
                        <div className="kpi-value">{metric.value}</div>
                        <div className="kpi-label">{metric.label}</div>
                    </div>
                ))}
            </div>

            {/* ROI Chart */}
            <div className="chart-card">
                <h3 className="chart-title">ROI Comparison by Channel</h3>
                <div className="chart-wrapper">
                    <BarChart width={1100} height={300} data={channelData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis dataKey="channel" type="category" width={90} />
                        <Tooltip />
                        <Bar dataKey="roi" radius={[0, 4, 4, 0]}>
                            {channelData.map((e, i) => (
                                <Cell key={i} fill={e.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </div>
            </div>

            {/* Pie + Line Charts */}
            <div className="chart-grid">
                <div className="chart-card">
                    <h3 className="chart-title">Budget Allocation</h3>
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <PieChart width={400} height={280}>
                            <Pie
                                data={channelData}
                                dataKey="budget"
                                cx="50%"
                                cy="50%"
                                outerRadius={90}
                                label
                            >
                                {channelData.map((e, i) => (
                                    <Cell key={i} fill={e.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </div>
                </div>

                <div className="chart-card">
                    <h3 className="chart-title">Monthly Spending Trend</h3>
                    <LineChart width={520} height={280} data={monthlyTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line dataKey="tv" stroke="#00843D" strokeWidth={2} />
                        <Line dataKey="tiktok" stroke="#000" strokeWidth={2} />
                        <Line dataKey="facebook" stroke="#1877F2" strokeWidth={2} />
                        <Line dataKey="youtube" stroke="#FF0000" strokeWidth={2} />
                    </LineChart>
                </div>
            </div>
        </div>
    );
}

export default OverviewTab;