import { Link } from "react-router-dom"

export function Logo() {
  return (
    <Link
    to="/"
    className="absolute left-0 inline-block z-50"
    style={{ pointerEvents: 'none' }}
  >
    <img
      src="/logo.png"
      alt="Logo"
      className="h-30 w-30 block"
      style={{ pointerEvents: 'auto' }}
    />
  </Link>
  )
}
