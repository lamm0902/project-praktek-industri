import { ReactNode } from 'react'

interface CardStatistikProps {
  title: string
  count: number
  icon: ReactNode
  color: string
}

export default function CardStatistik({ title, count, icon, color }: CardStatistikProps) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl shadow bg-white border">
      <div className={`w-10 h-10 flex items-center justify-center rounded-full ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs text-black">{title}</p>
        <p className="text-lg font-semibold text-stone-600">{count}</p>
      </div>
    </div>
  )
}
