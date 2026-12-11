import { Link } from 'react-router-dom'

export default function SidebarItem({ to, label, active }) {
  return (
    <Link to={to} className={active ? 'sidebar-item active' : 'sidebar-item'}>
      {label}
    </Link>
  )
}