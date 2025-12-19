import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

function OptimizationTab({ budgetComparison }) {
    return (
        <div className="chart-card">
            <h3 className="chart-title">Budget Reallocation Strategy</h3>
            <div className="chart-wrapper">
                <BarChart width={1100} height={320} data={budgetComparison} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="allocation" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="tv" stackId="a" fill="#00843D" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="tiktok" stackId="a" fill="#000000" />
                    <Bar dataKey="facebook" stackId="a" fill="#1877F2" />
                    <Bar dataKey="youtube" stackId="a" fill="#FF0000" />
                    <Bar dataKey="display" stackId="a" fill="#4285F4" />
                    <Bar dataKey="others" stackId="a" fill="#95A5A6" />
                </BarChart>
            </div>
        </div>
    );
}

export default OptimizationTab;