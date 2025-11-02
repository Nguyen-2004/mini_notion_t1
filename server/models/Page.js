const mongoose = require('mongoose');

const PageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['notes', 'schedule', 'daily-tasks', 'reminders', 'custom'],
    default: 'custom',
  },
  content: {
    type: String,
    default: '',
  },
  color: {
    type: String,
    default: '#ffffff',
  },
  icon: {
    type: String,
    default: '📄',
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('page', PageSchema);