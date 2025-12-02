'use client';

import React, { useState } from 'react';
import { Search, Calendar, Ship, Plane, Truck } from 'lucide-react';

export default function PricePredictionForm() {
    const [loading, setLoading] = useState(false);
    const [prediction, setPrediction] = useState<any>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Mock API call for now since backend might not be running on same port/proxy yet
        // In real implementation: await fetch('http://localhost:8000/api/v1/pricing/predict', ...)

        setTimeout(() => {
            setPrediction({
                price: 2450.00,
                currency: 'USD',
                confidence_score: 0.92,
                mode: 'Sea',
                origin: 'Shanghai',
                destination: 'Los Angeles'
            });
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 max-w-2xl">
            <h2 className="text-xl font-semibold mb-6">Get Instant Quote</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Origin Port/City</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-3 text-gray-500" size={18} />
                            <input
                                type="text"
                                placeholder="e.g. Shanghai"
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Destination</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-3 text-gray-500" size={18} />
                            <input
                                type="text"
                                placeholder="e.g. Los Angeles"
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Transport Mode</label>
                        <div className="flex space-x-4">
                            <button type="button" className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white py-2.5 rounded-lg">
                                <Ship size={18} />
                                <span>Sea</span>
                            </button>
                            <button type="button" className="flex-1 flex items-center justify-center space-x-2 bg-gray-700 text-gray-300 hover:bg-gray-600 py-2.5 rounded-lg transition-colors">
                                <Plane size={18} />
                                <span>Air</span>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400">Shipment Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 text-gray-500" size={18} />
                            <input
                                type="date"
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all transform active:scale-[0.98]"
                >
                    {loading ? 'Calculating Best and Most Accurat Rates...' : 'Generate Predictive Quote'}
                </button>
            </form>

            {prediction && (
                <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-gray-700 animate-in fade-in slide-in-from-bottom-4">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-gray-400 text-sm">Estimated Freight Cost</p>
                            <h3 className="text-3xl font-bold text-white mt-1">
                                ${prediction.price.toLocaleString()} <span className="text-lg text-gray-500 font-normal">USD</span>
                            </h3>
                        </div>
                        <div className="text-right">
                            <p className="text-gray-400 text-sm">Confidence Score</p>
                            <div className="flex items-center justify-end space-x-2 mt-1">
                                <div className="h-2 w-16 bg-gray-700 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500" style={{ width: `${prediction.confidence_score * 100}%` }} />
                                </div>
                                <span className="text-green-400 font-bold">{(prediction.confidence_score * 100).toFixed(0)}%</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-800">
                        <div>
                            <p className="text-xs text-gray-500 uppercase">Origin</p>
                            <p className="font-medium">{prediction.origin}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase">Destination</p>
                            <p className="font-medium">{prediction.destination}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase">Mode</p>
                            <p className="font-medium flex items-center space-x-1">
                                <Ship size={14} />
                                <span>{prediction.mode}</span>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
