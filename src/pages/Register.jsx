import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setErrors({}); setLoading(true);
        try {
            await register(form);
            navigate('/preferences');
        } catch (err) {
            const data = err.response?.data;
            if (data?.errors) {
                setErrors(data.errors);
            } else {
                setErrors({ general: data?.message || 'Registration failed.' });
            }
        } finally {
            setLoading(false);
        }
    };

    const field = (key, label, type = 'text', placeholder = '') => (
        <div className="form-group">
            <label className="form-label">{label}</label>
            <input className="form-input" type={type} placeholder={placeholder} required
                value={form[key]} onChange={set(key)} />
            {errors[key] && <span className="form-error">⚠ {errors[key][0]}</span>}
        </div>
    );

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-logo">
                    <span style={{ fontSize: '1.4rem' }}>📰</span> NewsPulse
                </div>
                <h1 className="auth-title">Create account</h1>
                <p className="auth-sub">Join NewsPulse and get your personalized news feed</p>

                {errors.general && <div className="alert alert-error">⚠️ {errors.general}</div>}

                <form onSubmit={submit}>
                    {field('name', 'Full Name', 'text', 'John Doe')}
                    {field('email', 'Email Address', 'email', 'you@example.com')}
                    {field('password', 'Password', 'password', 'Min 8 characters')}
                    {field('password_confirmation', 'Confirm Password', 'password', 'Repeat your password')}

                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
                        {loading ? 'Creating account…' : 'Create Account →'}
                    </button>
                </form>

                <div className="auth-footer">
                    Already have an account? <Link to="/login" className="auth-link">Sign in</Link>
                </div>
            </div>
        </div>
    );
}
