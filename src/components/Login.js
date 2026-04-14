import React, { useState } from 'react';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Admin credentials
        if (username === 'admin' && password === 'Sowmya@1998') {
            onLogin('admin');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="login-icon">
                        <i className="fas fa-lock"></i>
                    </div>
                    <h2>Family Document Center</h2>
                    <p>Please login to access documents</p>
                </div>
                
                <form onSubmit={handleSubmit} className="login-form">
                    {error && <div className="error-message">{error}</div>}
                    
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <div className="input-group">
                            <i className="fas fa-user"></i>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter username"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <div className="input-group">
                            <i className="fas fa-key"></i>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                required
                            />
                        </div>
                    </div>
                    
                    <button type="submit" className="login-btn">
                        <i className="fas fa-sign-in-alt"></i>
                        Login
                    </button>
                </form>
                
                <div className="login-footer">
                    <p>Secure access to family documents</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
