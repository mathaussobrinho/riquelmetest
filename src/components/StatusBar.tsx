import { useSysTime } from '../hooks/useSysTime'

export function StatusBar() {
  const time = useSysTime()

  return (
    <div className="status-bar">
      <div className="status-bar__left">
        <span className="status-bar__pulse">Uplink estável</span>
        <span>TLS 1.3</span>
        <span>Latência &lt; 50ms</span>
      </div>
      <span className="status-bar__time" aria-live="polite">
        {time}
      </span>
    </div>
  )
}
