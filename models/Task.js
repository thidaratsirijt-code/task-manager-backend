const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  note: {
    type: String,
    default: ""
  },
  completed: {
    type: Boolean,
    default: false
  },
  dueDate: {
    type: String,
    default: ""
  }
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;