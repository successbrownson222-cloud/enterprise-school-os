import SidebarItem from './SidebarItem.jsx'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>EduManage</h2>
      <SidebarItem to="/dashboard" label="Dashboard" active />
      <SidebarItem to="/students" label="Students" />
      <SidebarItem to="/finance" label="Finance" />
      <SidebarItem to="/academics" label="Academics" />
    </aside>
  )
}