const Resource = require('../models/Resource');
const StudyGroup = require('../models/StudyGroup');

// @desc    Add a new resource
// @route   POST /api/resources
// @access  Public
const addResource = async (req, res) => {
  try {
    const { title, url, authorName, groupId } = req.body;

    if (!title || !url || !authorName || !groupId) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if the group exists before adding a resource to it
    const groupExists = await StudyGroup.findById(groupId);
    if (!groupExists) {
      return res.status(404).json({ message: 'Study Group not found' });
    }

    const resource = await Resource.create({
      title,
      url,
      authorName,
      groupId
    });

    res.status(201).json(resource);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Public
const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    await resource.deleteOne();

    res.status(200).json({ message: `Deleted resource ${req.params.id}` });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
  addResource,
  deleteResource
};
