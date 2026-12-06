'use client';

import React from 'react';

interface TableDataProps {
    data: {
        columns: string[];
        rows: any[][];
        total_rows: number;
    };
}

export function DataListing({ data }: TableDataProps) {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gray-50/50">
                <h3 className="font-bold text-gray-900">Campaign Data Source</h3>
                <span className="text-xs font-semibold px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full">
                    {data.total_rows} Records Found
                </span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
                        <tr>
                            {data.columns.map((col) => (
                                <th key={col} className="px-6 py-4 font-bold tracking-wider">
                                    {col.replace(/_/g, ' ')}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {data.rows.map((row, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                {row.map((cell, cellIdx) => (
                                    <td key={cellIdx} className="px-6 py-4 text-gray-700 whitespace-nowrap">
                                        {typeof cell === 'number' && cell % 1 !== 0 ? cell.toFixed(2) : String(cell)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
