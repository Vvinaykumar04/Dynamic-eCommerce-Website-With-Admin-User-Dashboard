
import { NavLink, useNavigate } from "react-router-dom";
import "../pages/Dashboard.css";
import "./Sidebar.css";

function Sidebar({ isOpen, onClose }) {
    const navigate = useNavigate();

    const linkClass = ({ isActive }) =>
        `sidebar-link ${isActive ? "active" : ""}`;

    const handleLogout = () => {
        localStorage.removeItem("adminToken");

        if (onClose) {
            onClose();
        }

        navigate("/admin/login", { replace: true });
    };

    return (
        <>
            <aside
                className={`dashboard-sidebar ${isOpen ? "sidebar-open" : ""}`}
            >

                {/* Brand */}
                <div className="dashboard-brand">
                    <div className="dashboard-brand-icon">D</div>
                    <span>
                        ADMIN<span className="brand-highlight">PANEL</span>
                    </span>
                </div>

                {/* Main Menu */}
                <p className="sidebar-label">MAIN MENU</p>

                <nav className="sidebar-navigation">

                    <NavLink
                        to="/admin/dashboard"
                        end
                        className={linkClass}
                        onClick={onClose}
                    >
                        <span>▦</span> Dashboard
                    </NavLink>

                    <NavLink
                        to="/admin/users"
                        className={linkClass}
                        onClick={onClose}
                    >
                        <span>♙</span> Users
                    </NavLink>

                    <NavLink
                        to="/admin/products"
                        className={linkClass}
                        onClick={onClose}
                    >
                        <span>◇</span> Products
                    </NavLink>

                    <NavLink
                        to="/admin/orders"
                        className={linkClass}
                        onClick={onClose}
                    >
                        <span>▣</span> Orders
                    </NavLink>

                    <NavLink
                        to="/admin/analytics"
                        className={linkClass}
                        onClick={onClose}
                    >
                        <span>▤</span> Analytics
                    </NavLink>

                </nav>

                {/* Preferences */}
                <p className="sidebar-label sidebar-label-spaced">
                    PREFERENCES
                </p>

                <nav className="sidebar-navigation">

                    <NavLink
                        to="/admin/settings"
                        className={linkClass}
                        onClick={onClose}
                    >
                        <span>⚙</span> Settings
                    </NavLink>

                    <NavLink
                        to="/admin/help"
                        className={linkClass}
                        onClick={onClose}
                    >
                        <span>?</span> Help & Support
                    </NavLink>

                </nav>

                {/* Logout - Immediately Below Help & Support */}
                <button
                    type="button"
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    <span className="logout-icon">↪</span>
                    <span>Logout</span>
                </button>

                {/* Bottom User Profile */}
                <div className="sidebar-bottom">

                    <div className="sidebar-user">
                        <div className="user-avatar">SA</div>

                        <div className="sidebar-user-info">
                            <strong>Super Admin</strong>
                            <small>Administrator</small>
                        </div>
                    </div>

                </div>

            </aside>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={onClose}
                ></div>
            )}
        </>
    );
}

export default Sidebar;
