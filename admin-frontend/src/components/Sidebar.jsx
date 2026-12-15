
import { NavLink } from "react-router-dom";
import "../pages/Dashboard.css";

function Sidebar({ isOpen, onClose }) {
    const linkClass = ({ isActive }) =>
        `sidebar-link ${isActive ? "active" : ""}`;

    return (
        <>
            <aside className={`dashboard-sidebar ${isOpen ? "sidebar-open" : ""}`}>

                <div className="dashboard-brand">
                    <div className="dashboard-brand-icon">D</div>
                    <span>
                        ADMIN<span className="brand-highlight">PANEL</span>
                    </span>
                </div>

                <p className="sidebar-label">MAIN MENU</p>

                <nav className="sidebar-navigation">

                    <NavLink to="/dashboard" end className={linkClass} onClick={onClose}>
                        <span>▦</span> Dashboard
                    </NavLink>

                    <NavLink to="/admin/users" className={linkClass} onClick={onClose}>
                        <span>♙</span> Users
                    </NavLink>

                    <NavLink to="/admin/products" className={linkClass} onClick={onClose}>
                        <span>◇</span> Products
                    </NavLink>

                    <NavLink to="/admin/orders" className={linkClass} onClick={onClose}>
                        <span>▣</span> Orders
                    </NavLink>

                    <NavLink to="/admin/analytics" className={linkClass} onClick={onClose}>
                        <span>▤</span> Analytics
                    </NavLink>

                </nav>

                <p className="sidebar-label sidebar-label-spaced">
                    PREFERENCES
                </p>

                <nav className="sidebar-navigation">

                    <NavLink to="/admin/settings" className={linkClass} onClick={onClose}>
                        <span>⚙</span> Settings
                    </NavLink>

                    <NavLink to="/admin/help" className={linkClass} onClick={onClose}>
                        <span>?</span> Help & Support
                    </NavLink>

                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-user">
                        <div className="user-avatar">SA</div>
                        <div>
                            <strong>Super Admin</strong>
                            <small>Administrator</small>
                        </div>
                    </div>
                </div>

            </aside>

            {isOpen && (
                <div className="sidebar-overlay" onClick={onClose}></div>
            )}
        </>
    );
}

export default Sidebar;
