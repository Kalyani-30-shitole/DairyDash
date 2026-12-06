import { NavLink } from "react-router-dom";

const navigationItems = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: "bi-grid-1x2",
  },
  {
    title: "Categories",
    path: "/admin/categories",
    icon: "bi-tags",
  },
  {
    title: "Products",
    path: "/admin/products",
    icon: "bi-box-seam",
  },
  {
    title: "Suppliers",
    path: "/admin/suppliers",
    icon: "bi-truck",
  },
];

function Sidebar({ isOpen, closeSidebar }) {
  return (
    <>
      <div
        className={`dd-sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={closeSidebar}
      />

      <aside className={`dd-sidebar ${isOpen ? "show" : ""}`}>
        <div className="dd-sidebar-header">
          <div className="dd-brand">
            <div className="dd-brand-icon">D</div>

            <h2 className="dd-brand-name">
              Dairy<span>Dash</span>
            </h2>
          </div>
        </div>

        <div className="dd-sidebar-label">Main Menu</div>

        <nav className="dd-sidebar-nav">
          {navigationItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `dd-nav-link ${isActive ? "active" : ""}`
              }
            >
              <i className={`bi ${item.icon}`} />
              <span>{item.title}</span>
            </NavLink>
          ))}

          <div className="dd-sidebar-label px-2">Operations</div>

          <div className="dd-nav-link opacity-50">
            <i className="bi bi-boxes" />
            <span>Inventory</span>
          </div>

          <div className="dd-nav-link opacity-50">
            <i className="bi bi-cart3" />
            <span>Purchase Orders</span>
          </div>

          <div className="dd-nav-link opacity-50">
            <i className="bi bi-building" />
            <span>Warehouses</span>
          </div>

          <div className="dd-sidebar-label px-2">Management</div>

          <div className="dd-nav-link opacity-50">
            <i className="bi bi-people" />
            <span>Users & Roles</span>
          </div>

          <div className="dd-nav-link opacity-50">
            <i className="bi bi-graph-up" />
            <span>Reports</span>
          </div>
        </nav>

        <div className="dd-sidebar-footer">
          <div className="fw-semibold text-white">DairyDash</div>
          <div>Enterprise Inventory Platform</div>
          <div className="mt-2">Version 1.0.0</div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
