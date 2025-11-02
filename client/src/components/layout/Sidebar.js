import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPages } from '../../services/api';

const Sidebar = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="sidebar">
      <h2>Trang của bạn</h2>
      <ul className="sidebar-list">
        <li className="sidebar-item">
          <Link to="/dashboard">
            <i className="fas fa-home"></i> Trang chủ
          </Link>
        </li>
        {!loading &&
          pages.map((page) => (
            <li key={page._id} className="sidebar-item">
              <Link to={`/page/${page._id}`}>
                <span>{page.icon}</span> {page.title}
              </Link>
            </li>
          ))}
        <li className="sidebar-item">
          <Link to="/dashboard">
            <i className="fas fa-plus"></i> Thêm trang mới
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;