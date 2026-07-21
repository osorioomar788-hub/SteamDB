import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function PriceHistoryChart({ data }) {
  const chartData = data.map((point) => ({
    date: point.recordedAt,
    price: Number(point.price),
  }));

  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a475e" />
          <XAxis dataKey="date" stroke="#8f98a0" fontSize={12} />
          <YAxis stroke="#8f98a0" fontSize={12} width={50} />
          <Tooltip
            contentStyle={{
              background: '#1b2838',
              border: '1px solid #2a475e',
              borderRadius: 6,
              color: '#fff',
            }}
            formatter={(value) => [`$${value}`, 'Precio']}
            labelStyle={{ color: '#8f98a0' }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#66c0f4"
            strokeWidth={2}
            dot={{ r: 3, fill: '#66c0f4' }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
