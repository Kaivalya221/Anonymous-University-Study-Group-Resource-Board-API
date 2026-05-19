const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
  },
  url: {
    type: String,
    required: [true, 'Please add a URL'],
  },
  authorName: {
    type: String,
    required: [true, 'Please add an author name'],
  },
  groupId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'StudyGroup',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Resource', resourceSchema);
