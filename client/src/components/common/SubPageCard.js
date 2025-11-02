import React from 'react';

const SubPageCard = ({ subPage }) => {
  const getTypeIcon = (type) => {
    switch (type) {
      case 'note':
        return '📝';
      case 'appointment':
        return '📅';
      case 'task':
        return '✅';
      case 'reminder':
        return '⏰';
      default:
        return '📄';
    }
  };

  return (
    <div className="subpage-card">
      <div className="subpage-header">
        <span className="subpage-icon">{getTypeIcon(subPage.type)}</span>
        <h3 className="subpage-title">{subPage.title}</h3>
        {subPage.completed && (
          <span className="completed-badge">Hoàn thành</span>
        )}
      </div>
      <div className="subpage-content">
        <p>{subPage.content}</p>
        {subPage.dueDate && (
          <p className="due-date">
            Hạn: {new Date(subPage.dueDate).toLocaleDateString()}
          </p>
        )}
      </div>
      <div className="subpage-actions">
        <button className="btn btn-sm btn-light">Chỉnh sửa</button>
        <button className="btn btn-sm btn-danger">Xóa</button>
      </div>
    </div>
  );
};

export default SubPageCard;