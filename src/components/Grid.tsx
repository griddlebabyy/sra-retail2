import { ReactNode } from 'react'
import './Grid.css'

interface GridProps {
  children: ReactNode
  columns?: 2 | 3 | 4
  className?: string
}

const Grid = ({ children, columns = 3, className = '' }: GridProps) => {
  return (
    <div className={`grid grid--${columns} ${className}`}>
      {children}
    </div>
  )
}

export default Grid

