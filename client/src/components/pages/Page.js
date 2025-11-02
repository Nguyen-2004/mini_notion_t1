import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // <-- dùng useNavigate
import { getPage, updatePage, deletePage } from '../../services/api';
import SubPageCard from '../common/SubPageCard';

const Page = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // <-- thay useHistory
  const [page, setPage] = useState(null);
  const [subPages, setSubPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    color: '#ffffff',
    icon: '📄',
  });

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const res = await getPage(id);
        setPage(res.data);
        setFormData({
          title: res.data.title,
          content: res.data.content,
          color: res.data.color,
          icon: res.data.icon,
        });
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchPage();
  }, [id]);

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updatePage(id, formData);
      setPage(res.data);
      setEditMode(false);
    } catch (err) {
      console.error(err);
    }
  };

  const onDelete = async () => {
    if (window.confirm('Bạn có chắc chắn muốn xóa trang này?')) {
      try {
        await deletePage(id);
        navigate('/dashboard'); // <-- thay history.push bằng navigate
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) {
    return <div className="container">Đang tải...</div>;
  }

  return (
    <div className="container">
      <div className="page-header">
        {editMode ? (
          <form onSubmit={onSubmit} className="edit-form">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={onChange}
              className="page-title-input"
            />
            <div className="edit-form-controls">
              <input
                type="color"
                name="color"
                value={formData.color}
                onChange={onChange}
                className="color-picker"
              />
              <input
                type="text"
                name="icon"
                value={formData.icon}
                onChange={onChange}
                className="icon-input"
                placeholder="Biểu tượng"
              />
              <button type="submit" className="btn btn-success">
                Lưu
              </button>
              <button
                type="button"
                className="btn btn-light"
                onClick={() => setEditMode(false)}
              >
                Hủy
              </button>
            </div>
          </form>
        ) : (
          <>
            <h1 className="page-title">
              <span style={{ marginRight: '10px' }}>{page.icon}</span>
              {page.title}
            </h1>
            <div className="page-actions">
              <button
                className="btn btn-light"
                onClick={() => setEditMode(true)}
              >
                Chỉnh sửa
              </button>
              <button className="btn btn-danger" onClick={onDelete}>
                Xóa
              </button>
            </div>
          </>
        )}
      </div>

      <div className="page-content" style={{ backgroundColor: page.color }}>
        {editMode ? (
          <textarea
            name="content"
            value={formData.content}
            onChange={onChange}
            className="page-content-textarea"
            rows="10"
          />
        ) : (
          <div className="page-content-text">
            {page.content || <p>Nhấp vào "Chỉnh sửa" để thêm nội dung</p>}
          </div>
        )}
      </div>

      <div className="subpages-section">
        <h2>Nội dung con</h2>
        <div className="subpages-list">
          {subPages.map((subPage) => (
            <SubPageCard key={subPage._id} subPage={subPage} />
          ))}
        </div>
        <button className="btn btn-primary">Thêm nội dung mới</button>
      </div>
    </div>
  );
};

export default Page;
