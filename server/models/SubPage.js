const mongoose = require('mongoose');

const SubPageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['note', 'appointment', 'task', 'reminder'],
    default: 'note',
  },
  content: {
    type: String,
    default: '',
  },
  date: {
    type: Date,
    default: Date.now,
  },
  dueDate: {
    type: Date,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  page: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'page',
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
  },
});

module.exports = mongoose.model('subpage', SubPageSchema);