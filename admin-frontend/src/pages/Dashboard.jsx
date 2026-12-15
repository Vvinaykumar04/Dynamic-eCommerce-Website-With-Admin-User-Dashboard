
import { useState } from 'react';
import './Dashboard.css';


function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    const stats = [
        {
            title: 'Total Revenue',
            value: '$48,294',
            change: '+12.8%',
            icon: '$',
            color: 'purple'
        },
        {
            title: 'Total Orders',
            value: '2,450',
            change: '+8.2%',
            icon: '▣',
            color: 'blue'
        },
        {
            title: 'Total Customers',
            value: '1,840',
            change: '+15.4%',
            icon: '♙',
            color: 'green'
        },
        {
            title: 'Total Products',
            value: '580',
            change: '+5.6%',
            icon: '◇',
            color: 'orange'
        }
    ];

    const orders = [
        { id: '#ORD-1001', customer: 'John Smith', date: '12 Dec 2026', amount: '$250.00', status: 'Completed' },
        { id: '#ORD-1002', customer: 'Sarah Wilson', date: '11 Dec 2026', amount: '$180.00', status: 'Pending' },
        { id: '#ORD-1003', customer: 'Michael Brown', date: '10 Dec 2026', amount: '$320.00', status: 'Completed' },
        { id: '#ORD-1004', customer: 'Emily Davis', date: '09 Dec 2026', amount: '$120.00', status: 'Cancelled' },
        { id: '#ORD-1005', customer: 'David Miller', date: '08 Dec 2026', amount: '$450.00', status: 'Completed' }
    ];

    return (
        <div className="dashboard-layout">

            {/* Sidebar */}
            <aside className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>

                <div className="dashboard-brand">
                    <div className="dashboard-brand-icon">D</div>
                    <span>ADMIN<span className="brand-highlight">PANEL</span></span>
                </div>

                <p className="sidebar-label">MAIN MENU</p>

                <nav className="sidebar-navigation">
                    <a href="#dashboard" className="sidebar-link active" onClick={closeSidebar}>
                        <span>▦</span> Dashboard
                    </a>
                    <a href="#users" className="sidebar-link" onClick={closeSidebar}>
                        <span>♙</span> Users
                    </a>
                    <a href="#products" className="sidebar-link" onClick={closeSidebar}>
                        <span>◇</span> Products
                    </a>
                    <a href="#orders" className="sidebar-link" onClick={closeSidebar}>
                        <span>▣</span> Orders
                    </a>
                    <a href="#analytics" className="sidebar-link" onClick={closeSidebar}>
                        <span>▤</span> Analytics
                    </a>
                </nav>

                <p className="sidebar-label sidebar-label-spaced">PREFERENCES</p>

                <nav className="sidebar-navigation">
                    <a href="#settings" className="sidebar-link" onClick={closeSidebar}>
                        <span>⚙</span> Settings
                    </a>
                    <a href="#help" className="sidebar-link" onClick={closeSidebar}>
                        <span>?</span> Help & Support
                    </a>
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

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeSidebar}
                />
            )}

            {/* Main Content */}
            <main className="dashboard-main">

                {/* Topbar */}
                <header className="dashboard-topbar">

                    <button
                        type="button"
                        className="mobile-menu-button"
                        onClick={() => setSidebarOpen(prev => !prev)}
                        aria-label="Toggle sidebar"
                        aria-expanded={sidebarOpen}
                    >
                        ☰
                    </button>

                    <div>
                        <h2>Dashboard</h2>
                        <p>Welcome back! Here's what's happening today.</p>
                    </div>

                    <div className="topbar-actions">
                        <span className="topbar-date">14 December 2026</span>
                        <button type="button" className="notification-button">
                            ♧<span></span>
                        </button>
                    </div>

                </header>

                {/* Dashboard Content */}
                <section className="dashboard-content">

                    {/* Statistics */}
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div className="stat-card" key={index}>
                                <div className="stat-card-top">
                                    <span>{stat.title}</span>
                                    <div className={`stat-icon ${stat.color}`}>
                                        {stat.icon}
                                    </div>
                                </div>

                                <h3>{stat.value}</h3>

                                <div className="stat-card-bottom">
                                    <span className="stat-change">{stat.change}</span>
                                    <span>from last month</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="charts-grid">

                        <div className="dashboard-card revenue-card">
                            <div className="card-heading">
                                <div>
                                    <h3>Revenue Overview</h3>
                                    <p>Monthly revenue statistics</p>
                                </div>

                                <select defaultValue="2026">
                                    <option value="2026">2026</option>
                                    <option value="2025">2025</option>
                                </select>
                            </div>

                            <div className="chart-legend">
                                <span className="legend-dot revenue-dot"></span>
                                Revenue
                            </div>

                            <div className="line-chart">
                                <div className="chart-y-labels">
                                    <span>$50k</span>
                                    <span>$40k</span>
                                    <span>$30k</span>
                                    <span>$20k</span>
                                    <span>$10k</span>
                                </div>

                                <div className="line-chart-area">
                                    <div className="chart-grid-lines">
                                        <div></div>
                                        <div></div>
                                        <div></div>
                                        <div></div>
                                        <div></div>
                                    </div>

                                    <svg viewBox="0 0 600 200" preserveAspectRatio="none">
                                        <defs>
                                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#7064ec" stopOpacity="0.25" />
                                                <stop offset="100%" stopColor="#7064ec" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>

                                        <path
                                            d="M0 150 L75 120 L150 135 L225 75 L300 100 L375 55 L450 85 L525 30 L600 45 L600 200 L0 200 Z"
                                            fill="url(#revenueGradient)"
                                        />

                                        <polyline
                                            points="0,150 75,120 150,135 225,75 300,100 375,55 450,85 525,30 600,45"
                                            fill="none"
                                            stroke="#7064ec"
                                            strokeWidth="3"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>

                                    <div className="chart-x-labels">
                                        <span>Jan</span>
                                        <span>Feb</span>
                                        <span>Mar</span>
                                        <span>Apr</span>
                                        <span>May</span>
                                        <span>Jun</span>
                                        <span>Jul</span>
                                        <span>Aug</span>
                                        <span>Sep</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-card sales-card">
                            <div className="card-heading">
                                <div>
                                    <h3>Order Statistics</h3>
                                    <p>Orders by status</p>
                                </div>
                            </div>

                            <div className="donut-wrapper">
                                <div className="donut-chart">
                                    <div className="donut-center">
                                        <strong>2,450</strong>
                                        <span>Total Orders</span>
                                    </div>
                                </div>
                            </div>

                            <div className="donut-legend">
                                <div>
                                    <span className="legend-dot completed-dot"></span>
                                    Completed
                                    <strong>68%</strong>
                                </div>
                                <div>
                                    <span className="legend-dot pending-dot"></span>
                                    Pending
                                    <strong>22%</strong>
                                </div>
                                <div>
                                    <span className="legend-dot cancelled-dot"></span>
                                    Cancelled
                                    <strong>10%</strong>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Recent Orders */}
                    <div className="dashboard-card orders-card">
                        <div className="card-heading">
                            <div>
                                <h3>Recent Orders</h3>
                                <p>Latest customer orders</p>
                            </div>

                            <button type="button" className="view-all-button">
                                View All
                            </button>
                        </div>

                        <div className="table-wrapper">
                            <table className="orders-table">
                                <thead>
                                    <tr>
                                        <th>ORDER ID</th>
                                        <th>CUSTOMER</th>
                                        <th>DATE</th>
                                        <th>AMOUNT</th>
                                        <th>STATUS</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.map((order, index) => (
                                        <tr key={index}>
                                            <td className="order-id">{order.id}</td>
                                            <td>{order.customer}</td>
                                            <td>{order.date}</td>
                                            <td className="order-amount">{order.amount}</td>
                                            <td>
                                                <span className={`order-status ${order.status.toLowerCase()}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </section>
            </main>
        </div>
    );
}

export default Dashboard;
