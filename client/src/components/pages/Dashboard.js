import React, { useState, useEffect } from 'react';
import { getPages, createPage } from '../../services/api';
import PageCard from '../common/PageCard';

const Dashboard = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPage, setNewPage] = useState({
    title: '',
    type: 'custom',
    color: '#ffffff',
    icon: '📄',
  });

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const res = await getPages();
        setPages(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchPages();
  }, []);

  const onChange = (e) =>
    setNewPage({ ...newPage, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await createPage(newPage);
      setPages([...pages, res.data]);
      setNewPage({
        title: '',
        type: 'custom',
        color: '#ffffff',
        icon: '📄',
      });
      setShowAddForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  const predefinedTemplates = [
    { title: 'Ghi chú', type: 'notes', icon: '📝', color: '#f9f9f9' },
    { title: 'Lịch trình', type: 'schedule', icon: '📅', color: '#e6f7ff' },
    { title: 'Công việc hàng ngày', type: 'daily-tasks', icon: '✅', color: '#f6ffed' },
    { title: 'Nhắc hẹn', type: 'reminders', icon: '⏰', color: '#fff7e6' },
  ];

  if (loading) {
    return <div className="container">Đang tải...</div>;
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Trang chủ</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          Thêm trang mới
        </button>
      </div>

      {showAddForm && (
        <div className="add-page-form">
          <h2>Tạo trang mới</h2>
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="title">Tiêu đề</label>
              <input
                type="text"
                name="title"
                value={newPage.title}
                onChange={onChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="type">Loại trang</label>
              <select name="type" value={newPage.type} onChange={onChange}>
                <option value="custom">Tùy chỉnh</option>
                <option value="notes">Ghi chú</option>
                <option value="schedule">Lịch trình</option>
                <option value="daily-tasks">Công việc hàng ngày</option>
                <option value="reminders">Nhắc hẹn</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="icon">Biểu tượng</label>
              <input
                type="text"
                name="icon"
                value={newPage.icon}
                onChange={onChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="color">Màu nền</label>
              <input
                type="color"
                name="color"
                value={newPage.color}
                onChange={onChange}
              />
            </div>
            <input
              type="submit"
              value="Tạo trang"
              className="btn btn-primary"
            />
          </form>
        </div>
      )}

      <div className="templates-section">
        <h2>Sử dụng mẫu có sẵn</h2>
        <div className="templates-grid">
          {predefinedTemplates.map((template, index) => (
            <div
              key={index}
              className="template-card"
              onClick={() => {
                setNewPage({
                  title: template.title,
                  type: template.type,
                  icon: template.icon,
                  color: template.color,
                });
                setShowAddForm(true);
              }}
            >
              <div className="template-icon">{template.icon}</div>
              <div className="template-title">{template.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pages-section">
        <h2>Các trang của bạn</h2>
        <div className="pages-grid">
          {pages.map((page) => (
            <PageCard key={page._id} page={page} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;