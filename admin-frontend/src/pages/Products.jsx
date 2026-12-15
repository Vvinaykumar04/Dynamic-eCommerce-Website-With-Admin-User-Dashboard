
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import './Products.css';

const initialProducts = [
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 2499, stock: 45, status: 'Active', image: '🎧', description: 'Premium wireless headphones with clear sound and noise cancellation.' },
    { id: 2, name: 'Smart Watch', category: 'Electronics', price: 3999, stock: 28, status: 'Active', image: '⌚', description: 'Smart watch with fitness tracking and notifications.' },
    { id: 3, name: 'Running Shoes', category: 'Fashion', price: 1899, stock: 0, status: 'Out of Stock', image: '👟', description: 'Comfortable lightweight running shoes.' },
    { id: 4, name: 'Leather Backpack', category: 'Accessories', price: 2999, stock: 16, status: 'Active', image: '🎒', description: 'Stylish everyday backpack with multiple compartments.' },
    { id: 5, name: 'Coffee Mug', category: 'Home & Living', price: 499, stock: 65, status: 'Active', image: '☕', description: 'Ceramic coffee mug for everyday use.' },
    { id: 6, name: 'Sunglasses', category: 'Fashion', price: 1299, stock: 12, status: 'Inactive', image: '🕶️', description: 'Modern UV-protected sunglasses.' },
    { id: 7, name: 'Bluetooth Speaker', category: 'Electronics', price: 1599, stock: 32, status: 'Active', image: '🔊', description: 'Portable Bluetooth speaker with rich sound.' }
];

const emptyForm = {
    name: '',
    category: 'Electronics',
    price: '',
    stock: '',
    status: 'Active',
    image: '📦',
    description: ''
};

function Products() {
    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [products, setProducts] = useState(initialProducts);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [modal, setModal] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [formError, setFormError] = useState('');
    const [deleteId, setDeleteId] = useState(null);

    const closeSidebar = () => setSidebarOpen(false);

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.category.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            categoryFilter === 'All' || product.category === categoryFilter;

        const matchesStatus =
            statusFilter === 'All' || product.status === statusFilter;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    const openAddModal = () => {
        setForm(emptyForm);
        setFormError('');
        setModal('add');
    };

    const openEditModal = product => {
        setSelectedProduct(product);
        setForm({
            name: product.name,
            category: product.category,
            price: product.price,
            stock: product.stock,
            status: product.status,
            image: product.image,
            description: product.description
        });
        setFormError('');
        setModal('edit');
    };

    const saveProduct = event => {
        event.preventDefault();

        if (!form.name.trim() || !form.price || !form.stock) {
            setFormError('Please fill all required fields.');
            return;
        }

        if (Number(form.price) < 0 || Number(form.stock) < 0) {
            setFormError('Price aur stock negative nahi ho sakte.');
            return;
        }

        if (modal === 'add') {
            const newProduct = {
                ...form,
                id: Date.now(),
                price: Number(form.price),
                stock: Number(form.stock),
                image: form.image || '📦'
            };

            setProducts(prev => [newProduct, ...prev]);
        } else {
            setProducts(prev =>
                prev.map(product =>
                    product.id === selectedProduct.id
                        ? {
                            ...product,
                            ...form,
                            price: Number(form.price),
                            stock: Number(form.stock)
                        }
                        : product
                )
            );
        }

        setModal('');
        setSelectedProduct(null);
        setForm(emptyForm);
    };

    const deleteProduct = () => {
        setProducts(prev => prev.filter(product => product.id !== deleteId));
        setDeleteId(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminData');
        navigate('/login');
    };

    return (
        <div className="dashboard-layout products-layout">

            {/* Sidebar */}
            <aside className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
                <div className="dashboard-brand">
                    <div className="dashboard-brand-icon">D</div>
                    <span>ADMIN<span className="brand-highlight">PANEL</span></span>
                </div>

                <p className="sidebar-label">MAIN MENU</p>

                <nav className="sidebar-navigation">
                    <a href="/dashboard" className="sidebar-link" onClick={closeSidebar}>
                        <span>▦</span> Dashboard
                    </a>
                    <a href="/admin/users" className="sidebar-link" onClick={closeSidebar}>
                        <span>♙</span> Users
                    </a>
                    <a href="/admin/products" className="sidebar-link active" onClick={closeSidebar}>
                        <span>◇</span> Products
                    </a>
                    <a href="/admin/orders" className="sidebar-link" onClick={closeSidebar}>
                        <span>▣</span> Orders
                    </a>
                    <a href="/admin/analytics" className="sidebar-link" onClick={closeSidebar}>
                        <span>▤</span> Analytics
                    </a>
                </nav>

                <p className="sidebar-label sidebar-label-spaced">PREFERENCES</p>

                <nav className="sidebar-navigation">
                    <a href="/admin/settings" className="sidebar-link" onClick={closeSidebar}>
                        <span>⚙</span> Settings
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
                    <button className="products-logout" onClick={handleLogout}>
                        ↪ Logout
                    </button>
                </div>
            </aside>

            {sidebarOpen && (
                <div className="sidebar-overlay" onClick={closeSidebar}></div>
            )}

            {/* Main */}
            <main className="dashboard-main">

                <header className="dashboard-topbar">
                    <button
                        type="button"
                        className="mobile-menu-button"
                        onClick={() => setSidebarOpen(prev => !prev)}
                    >
                        ☰
                    </button>

                    <div>
                        <h2>Products</h2>
                        <p>Manage your store products and inventory.</p>
                    </div>

                    <div className="topbar-actions">
                        <span className="topbar-date">Product Management</span>
                        <button type="button" className="notification-button">♧</button>
                    </div>
                </header>

                <section className="dashboard-content products-content">

                    {/* Page Heading */}
                    <div className="products-page-heading">
                        <div>
                            <h2>All Products</h2>
                            <p>Manage, organize and track your products.</p>
                        </div>
                        <button className="add-product-button" onClick={openAddModal}>
                            + Add Product
                        </button>
                    </div>

                    {/* Summary Cards */}
                    <div className="product-stats">
                        <div className="product-stat-card">
                            <span>Total Products</span>
                            <strong>{products.length}</strong>
                            <span className="product-stat-icon purple-bg">◇</span>
                        </div>
                        <div className="product-stat-card">
                            <span>Active Products</span>
                            <strong>{products.filter(p => p.status === 'Active').length}</strong>
                            <span className="product-stat-icon green-bg">✓</span>
                        </div>
                        <div className="product-stat-card">
                            <span>Out of Stock</span>
                            <strong>{products.filter(p => p.stock === 0).length}</strong>
                            <span className="product-stat-icon orange-bg">!</span>
                        </div>
                        <div className="product-stat-card">
                            <span>Total Categories</span>
                            <strong>{new Set(products.map(p => p.category)).size}</strong>
                            <span className="product-stat-icon blue-bg">▦</span>
                        </div>
                    </div>

                    {/* Product Table */}
                    <div className="products-table-card">

                        <div className="products-toolbar">
                            <div>
                                <h3>Product List</h3>
                                <p>{filteredProducts.length} products found</p>
                            </div>

                            <div className="products-filters">
                                <input
                                    type="search"
                                    placeholder="Search products..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                />

                                <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                                    <option value="All">All Categories</option>
                                    <option>Electronics</option>
                                    <option>Fashion</option>
                                    <option>Accessories</option>
                                    <option>Home & Living</option>
                                </select>

                                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
                                    <option value="All">All Status</option>
                                    <option>Active</option>
                                    <option>Inactive</option>
                                    <option>Out of Stock</option>
                                </select>
                            </div>
                        </div>

                        <div className="products-table-wrapper">
                            <table className="products-table">
                                <thead>
                                    <tr>
                                        <th>PRODUCT</th>
                                        <th>CATEGORY</th>
                                        <th>PRICE</th>
                                        <th>STOCK</th>
                                        <th>STATUS</th>
                                        <th>ACTIONS</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredProducts.map(product => (
                                        <tr key={product.id}>
                                            <td>
                                                <div className="product-info">
                                                    <div className="product-image">{product.image}</div>
                                                    <div>
                                                        <strong>{product.name}</strong>
                                                        <small>PRD-{product.id}</small>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{product.category}</td>
                                            <td className="product-price">₹{product.price.toLocaleString('en-IN')}</td>
                                            <td>
                                                <span className={product.stock === 0 ? 'stock-empty' : 'stock-normal'}>
                                                    {product.stock} units
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`product-status ${product.status.toLowerCase().replaceAll(' ', '-')}`}>
                                                    {product.status}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="product-actions">
                                                    <button title="View" onClick={() => {
                                                        setSelectedProduct(product);
                                                        setModal('view');
                                                    }}>◉</button>
                                                    <button title="Edit" onClick={() => openEditModal(product)}>✎</button>
                                                    <button title="Delete" className="delete-action" onClick={() => setDeleteId(product.id)}>⌫</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}

                                    {filteredProducts.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="products-empty">
                                                No products found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </section>
            </main>

            {/* Add / Edit Modal */}
            {(modal === 'add' || modal === 'edit') && (
                <div className="product-modal-backdrop" onClick={() => setModal('')}>
                    <div className="product-modal" onClick={e => e.stopPropagation()}>
                        <div className="product-modal-header">
                            <div>
                                <h3>{modal === 'add' ? 'Add New Product' : 'Edit Product'}</h3>
                                <p>Enter product information below.</p>
                            </div>
                            <button onClick={() => setModal('')}>×</button>
                        </div>

                        <form onSubmit={saveProduct}>
                            <div className="product-form-grid">
                                <label className="full-field">
                                    Product Name *
                                    <input
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        placeholder="Enter product name"
                                    />
                                </label>

                                <label>
                                    Category *
                                    <select
                                        value={form.category}
                                        onChange={e => setForm({ ...form, category: e.target.value })}
                                    >
                                        <option>Electronics</option>
                                        <option>Fashion</option>
                                        <option>Accessories</option>
                                        <option>Home & Living</option>
                                    </select>
                                </label>

                                <label>
                                    Price (₹) *
                                    <input type="number" min="0" value={form.price}
                                        onChange={e => setForm({ ...form, price: e.target.value })}
                                        placeholder="Enter price"
                                    />
                                </label>

                                <label>
                                    Stock *
                                    <input type="number" min="0" value={form.stock}
                                        onChange={e => setForm({ ...form, stock: e.target.value })}
                                        placeholder="Enter quantity"
                                    />
                                </label>

                                <label>
                                    Status
                                    <select value={form.status}
                                        onChange={e => setForm({ ...form, status: e.target.value })}
                                    >
                                        <option>Active</option>
                                        <option>Inactive</option>
                                        <option>Out of Stock</option>
                                    </select>
                                </label>

                                <label>
                                    Product Icon
                                    <input value={form.image}
                                        onChange={e => setForm({ ...form, image: e.target.value })}
                                        placeholder="Example: 🎧"
                                    />
                                </label>

                                <label className="full-field">
                                    Description
                                    <textarea rows="3" value={form.description}
                                        onChange={e => setForm({ ...form, description: e.target.value })}
                                        placeholder="Enter product description"
                                    />
                                </label>
                            </div>

                            {formError && <p className="product-form-error">{formError}</p>}

                            <div className="product-modal-footer">
                                <button type="button" className="cancel-button" onClick={() => setModal('')}>
                                    Cancel
                                </button>
                                <button type="submit" className="save-product-button">
                                    {modal === 'add' ? 'Add Product' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* View Modal */}
            {modal === 'view' && selectedProduct && (
                <div className="product-modal-backdrop" onClick={() => setModal('')}>
                    <div className="product-modal view-product-modal" onClick={e => e.stopPropagation()}>
                        <div className="product-modal-header">
                            <div>
                                <h3>Product Details</h3>
                                <p>Complete product information.</p>
                            </div>
                            <button onClick={() => setModal('')}>×</button>
                        </div>

                        <div className="view-product-content">
                            <div className="view-product-icon">{selectedProduct.image}</div>
                            <h2>{selectedProduct.name}</h2>
                            <p>{selectedProduct.description}</p>

                            <div className="view-product-details">
                                <div><span>Product ID</span><strong>PRD-{selectedProduct.id}</strong></div>
                                <div><span>Category</span><strong>{selectedProduct.category}</strong></div>
                                <div><span>Price</span><strong>₹{selectedProduct.price.toLocaleString('en-IN')}</strong></div>
                                <div><span>Stock</span><strong>{selectedProduct.stock} units</strong></div>
                                <div><span>Status</span><strong>{selectedProduct.status}</strong></div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            {deleteId !== null && (
                <div className="product-modal-backdrop" onClick={() => setDeleteId(null)}>
                    <div className="delete-confirm-modal" onClick={e => e.stopPropagation()}>
                        <div className="delete-warning-icon">!</div>
                        <h3>Delete Product?</h3>
                        <p>Are you sure you want to delete this product? This action cannot be undone.</p>
                        <div className="product-modal-footer">
                            <button className="cancel-button" onClick={() => setDeleteId(null)}>Cancel</button>
                            <button className="confirm-delete-button" onClick={deleteProduct}>Delete Product</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Products;
