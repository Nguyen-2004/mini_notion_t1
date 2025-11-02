import React from 'react';
import { Link } from 'react-router-dom';

const PageCard = ({ page }) => {
  return (
    <div className="page-card" style={{ backgroundColor: page.color }}>
      <Link to={`/page/${page._id}`} className="page-card-link">
        <div className="page-card-icon">{page.icon}</div>
        <div className="page-card-title">{page.title}</div>
        <div className="page-card-type">{page.type}</div>
      </Link>
    </div>
  );
};

export default PageCard;