import { useEffect, useState } from 'react'

export function useSysTime(): string {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('pt-BR', { hour12: false }),
  )

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString('pt-BR', { hour12: false }))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}
