import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: '',
  });

  const { username, email, password, password2 } = formData;

  const { register, isAuthenticated, error, clearError } = useContext(AuthContext);

  const navigate = useNavigate();

  // Thêm state loading
  const [loading, setLoading] = useState(false);

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    clearError();
    setLoading(true);

    if (password !== password2) {
      alert('Mật khẩu không khớp');
      setLoading(false);
      return;
    }

    try {
      const res = await register({ username, email, password });
      if (res && res.data) {
        setLoading(false);
        navigate('/dashboard');
      }
    } catch (err) {
      setLoading(false);
      // Lỗi đã được lưu trong state.error → hiển thị ở UI
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="form-container">
      <h1>
        Đăng ký <span className="text-primary">Mini Notion</span>
      </h1>



      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="username">Tên người dùng</label>
          <input
            type="text"
            name="username"
            value={username}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={onChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Mật khẩu</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={onChange}
            required
            minLength="6"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password2">Xác nhận mật khẩu</label>
          <input
            type="password"
            name="password2"
            value={password2}
            onChange={onChange}
            required
            minLength="6"
          />
        </div>

        {/* NÚT ĐĂNG KÝ CÓ LOADING */}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary btn-block"
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading ? 'Đang đăng ký...' : 'Đăng ký'}
        </button>
      </form>
        {/* HIỂN THỊ LỖI */}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* HIỂN THỊ LOADING */}
      {loading && <div className="spinner">Đang xử lý...</div>}
      <p className="my-1">
        Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
      </p>
    </div>
  );
};

export default Register;