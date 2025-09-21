'use client';

import { useState } from 'react';

type Entry = {
  id: number;
  name: string;
  amount: number;
  type: 'income' | 'expense';
  month: string;
};

export default function HomeBudget() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [month, setMonth] = useState('January');
  const [filterMonth, setFilterMonth] = useState('All');

  const addEntry = () => {
    if (!name || !amount || isNaN(Number(amount))) return;
    const newEntry: Entry = {
      id: Date.now(),
      name,
      amount: Number(amount),
      type,
      month,
    };
    setEntries([...entries, newEntry]);
    setName('');
    setAmount('');
  };

  const deleteEntry = (id: number) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const clearAll = () => setEntries([]);

  // Filtered entries by month
  const filteredEntries =
    filterMonth === 'All'
      ? entries
      : entries.filter((e) => e.month === filterMonth);

  const totalIncome = filteredEntries
    .filter((e) => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpense = filteredEntries
    .filter((e) => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0);

  const balance = totalIncome - totalExpense;

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  // Chart data calculation (month-wise totals)
  const chartData = months.map((m) => {
    const monthIncome = entries
      .filter((e) => e.month === m && e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
    const monthExpense = entries
      .filter((e) => e.month === m && e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
    return { month: m, income: monthIncome, expense: monthExpense };
  });

  // Chart scale
  const maxValue = Math.max(
    ...chartData.map((d) => Math.max(d.income, d.expense, 0)),
    100
  );

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 p-6 overflow-hidden">
      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <span className="absolute top-10 left-5 text-4xl opacity-20 animate-bounce">💰</span>
        <span className="absolute top-40 right-10 text-5xl opacity-20 animate-pulse">🏠</span>
        <span className="absolute bottom-20 left-20 text-4xl opacity-20 animate-bounce">✨</span>
        <span className="absolute bottom-32 right-32 text-5xl opacity-20 animate-ping">📊</span>
      </div>

      {/* Card */}
      <div className="relative bg-white rounded-2xl shadow-xl p-8 w-full max-w-4xl z-10">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          🏠 Home Budget Tracker
        </h1>

        {/* Input Section */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Item name..."
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount..."
            className="w-28 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'income' | 'expense')}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <button
            onClick={addEntry}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition"
          >
            Add
          </button>
        </div>

        {/* Filter Section */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-lg text-gray-700">Entries</h2>
          <select
            value={filterMonth}
            onChange={(e) => setFilterMonth(e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Months</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* List Section */}
        <ul className="divide-y divide-gray-200 mb-6 max-h-64 overflow-y-auto">
          {filteredEntries.map((e) => (
            <li
              key={e.id}
              className="flex justify-between items-center py-2 px-2 hover:bg-gray-50 rounded-lg"
            >
              <div>
                <span className="font-medium">{e.name}</span>
                <span
                  className={`ml-3 font-semibold ${
                    e.type === 'income' ? 'text-green-600' : 'text-red-500'
                  }`}
                >
                  {e.type === 'income' ? '+' : '-'} {e.amount} PKR
                </span>
                <span className="ml-3 text-sm text-gray-500">({e.month})</span>
              </div>
              <button
                onClick={() => deleteEntry(e.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                ❌
              </button>
            </li>
          ))}
          {filteredEntries.length === 0 && (
            <p className="text-center text-gray-400 py-4">No entries yet...</p>
          )}
        </ul>

        {/* Totals */}
        <div className="grid grid-cols-3 gap-3 text-center mb-6">
          <div className="bg-green-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600">Income</p>
            <p className="text-xl font-bold text-green-700">{totalIncome} PKR</p>
          </div>
          <div className="bg-red-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600">Expense</p>
            <p className="text-xl font-bold text-red-600">{totalExpense} PKR</p>
          </div>
          <div className="bg-indigo-100 p-4 rounded-xl">
            <p className="text-sm text-gray-600">Balance</p>
            <p className="text-xl font-bold text-indigo-700">{balance} PKR</p>
          </div>
        </div>

        {/* Chart Section */}
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          📊 Monthly Report
        </h2>
        <div className="w-full h-64 bg-gray-50 rounded-xl p-4 overflow-x-auto">
          <svg viewBox="0 0 800 200" className="w-full h-full">
            {chartData.map((d, i) => {
              const barWidth = 20;
              const gap = 40;
              const x = i * (barWidth * 2 + gap) + 50;
              const incomeHeight = (d.income / maxValue) * 150;
              const expenseHeight = (d.expense / maxValue) * 150;
              return (
                <g key={d.month}>
                  {/* Income Bar */}
                  <rect
                    x={x}
                    y={180 - incomeHeight}
                    width={barWidth}
                    height={incomeHeight}
                    fill="#16a34a"
                  />
                  {/* Expense Bar */}
                  <rect
                    x={x + barWidth + 5}
                    y={180 - expenseHeight}
                    width={barWidth}
                    height={expenseHeight}
                    fill="#dc2626"
                  />
                  {/* Labels */}
                  <text
                    x={x + barWidth / 2}
                    y={195}
                    textAnchor="middle"
                    fontSize="10"
                  >
                    {d.month.slice(0, 3)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Clear Button */}
        <button
          onClick={clearAll}
          className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
        >
          Clear All ❌
        </button>
      </div>
    </div>
  );
}
