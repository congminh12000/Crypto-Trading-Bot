'use client'

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

type PnlAreaChartProps = {
  value: number
}

function createSeries(base: number) {
  return Array.from({ length: 14 }, (_, index) => {
    const drift = (Math.random() - 0.5) * 20
    const point = Number((base + drift + index * 2.4).toFixed(2))
    return {
      name: `D${index + 1}`,
      pnl: point
    }
  })
}

export function PnlAreaChart({ value }: PnlAreaChartProps) {
  const data = createSeries(value)

  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: 4, right: 12, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="pnlGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B8B66" stopOpacity={0.48} />
              <stop offset="100%" stopColor="#0B8B66" stopOpacity={0.08} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip />
          <Area type="monotone" dataKey="pnl" stroke="#0B8B66" fill="url(#pnlGradient)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
