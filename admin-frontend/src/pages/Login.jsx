import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../services/authService'; 
import './Login.css';

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        setError("");

        // First validation
        if (!email.trim() || !password.trim()) {
            setError("Email and password are required.");
            setLoading(false);
            return;
        }

        // Loading starts only after validation
        try {
            setLoading(true);

            const response = await loginAdmin(email, password);

            console.log(response);

            // Save JWT token
            localStorage.setItem(
                'adminToken',
                response.token
            );

            // Save admin data
            localStorage.setItem(
                'adminData',
                JSON.stringify(response.admin)
            );

            // Dashboard par redirect
            navigate('/admin/dashboard');

        } catch (error) {
            setError(
            error.response?.data?.message || "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-brand-panel">
                <div className="brand-logo">
                    <span className="brand-icon">A</span>
                    <span>ADMIN PORTAL</span>
                </div>

                <div className="brand-content">
                    <span className="brand-tag">MANAGEMENT SYSTEM</span>

                    <h1>
                        Manage your business
                        <br />
                        with confidence.
                    </h1>

                    <p>
                        Your central workspace to manage products,
                        content and business operations.
                    </p>

                    <div className="security-info">
                        <span>🛡️</span>
                        <div>
                            <strong>Secure Admin Access</strong>
                            <p>Protected access for authorized administrators.</p>
                        </div>
                    </div>
                </div>

                <div className="brand-footer">
                    © 2026 Admin Portal. All rights reserved.
                </div>
            </div>

            <div className="login-form-panel">
                <div className="login-form-wrapper">
                    <div className="login-heading">
                        <span>WELCOME BACK</span>
                        <h2>Sign in to your account</h2>
                        <p>Enter your credentials to continue.</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="login-form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@company.com"
                                
                            />
                        </div>

                        <div className="login-form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                
                            />
                        </div>
                        {error && (
                            <p style={{ color: 'red', marginBottom: '15px' }}>
                                {error}
                            </p>
                        )}

                        <button type="submit" className="login-button" disabled={loading}>
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="login-bottom-text">
                        Authorized personnel only
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Login;
