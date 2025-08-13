import { Outlet } from "@tanstack/react-router";

export default function App(){
  return(
    <div className="min-h-screen bg-white text-gray-800">
      <Outlet />
    </div>
  )
}