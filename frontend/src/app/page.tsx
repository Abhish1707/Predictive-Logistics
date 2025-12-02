'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';

const data = [
    { name: 'Jan', price: 4000 },
    { name: 'Feb', price: 3000 },
    { name: 'Mar', price: 2000 },
    { name: 'Apr', price: 2780 },
    { name: 'May', price: 1890 },
    { name: 'Jun', price: 2390 },
    { name: 'Jul', price: 3490 },
];

const StatCard = ({ title, value, trend, positive }: { title: string, value: string, trend: string, positive: boolean }) => (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white">{value}</span>
            <span className={`text-sm font-medium ${positive ? 'text-green-400' : 'text-red-400'}`}>
                {trend}
            </span>
        </div>
    </div>
);

export default function Home() {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Avg. Freight Rate" value="$2,450" trend="+12.5%" positive={false} />
                <StatCard title="Active Quotes" value="1,234" trend="+5.2%" positive={true} />
                <StatCard title="Margin Impact" value="+8.2%" trend="+1.2%" positive={true} />
                <StatCard title="Prediction Accuracy" value="94.2%" trend="+0.5%" positive={true} />
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-6">Global Freight Index Trend</h3>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="price" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
