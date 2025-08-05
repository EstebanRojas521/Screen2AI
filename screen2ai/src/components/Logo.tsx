import { useNavigate } from "react-router-dom"

export function Logo() {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate("/")}
      className="absolute top-11 left-10 cursor-pointer inline-block z-50"
    >
      <img
        src="/logo.png"
        alt="Logo"
        className="h-10 w-10 block"
      />
    </div>
  )
}
