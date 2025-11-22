
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { VibrationDataPoint } from '../types';

interface VibrationChartProps {
  data: VibrationDataPoint[];
}

const VibrationChart: React.FC<VibrationChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 10,
          left: -20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
        <XAxis dataKey="timestamp" hide={true} />
        <YAxis 
            label={{ value: 'Acceleration (g)', angle: -90, position: 'insideLeft', fill: '#A0AEC0', style: {fontSize: '12px'} }}
            stroke="#A0AEC0" 
            tick={{ fill: '#A0AEC0', fontSize: 10 }}
        />
        <Tooltip
            contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568', color: '#E2E8F0' }}
            labelStyle={{ color: '#A0AEC0' }}
        />
        <Legend wrapperStyle={{fontSize: "12px"}}/>
        <Line type="monotone" dataKey="x" stroke="#4299E1" strokeWidth={2} dot={false} name="X-axis" />
        <Line type="monotone" dataKey="y" stroke="#48BB78" strokeWidth={2} dot={false} name="Y-axis" />
        <Line type="monotone" dataKey="z" stroke="#F56565" strokeWidth={2} dot={false} name="Z-axis" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default VibrationChart;
