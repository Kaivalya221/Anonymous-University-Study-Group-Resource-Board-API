const StudyGroup = require('../models/StudyGroup');
const Resource = require('../models/Resource');

// @desc    Get all study groups
// @route   GET /api/groups
// @access  Public
const getGroups = async (req, res) => {
  try {
    const groups = await StudyGroup.find();
    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get single study group by ID and populate resources
// @route   GET /api/groups/:id
// @access  Public
const getGroupById = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: 'Study Group not found' });
    }

    const resources = await Resource.find({ groupId: group._id });
    
    // Return group with its resources
    res.status(200).json({
      group,
      resources
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create a new study group
// @route   POST /api/groups
// @access  Public
const createGroup = async (req, res) => {
  try {
    const { name, subject, description } = req.body;

    if (!name || !subject) {
      return res.status(400).json({ message: 'Please provide a name and subject' });
    }

    const group = await StudyGroup.create({
      name,
      subject,
      description
    });

    res.status(201).json(group);
  } catch (error) {
    res.status(400).json({ message: 'Bad Request', error: error.message });
  }
};

// @desc    Delete a study group and its resources
// @route   DELETE /api/groups/:id
// @access  Public
const deleteGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Study Group not found' });
    }

    // Delete all resources associated with this group to prevent orphaned data
    await Resource.deleteMany({ groupId: group._id });
    
    // Delete the group itself
    await group.deleteOne();

    res.status(200).json({ message: `Deleted group ${req.params.id} and associated resources` });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = {
  getGroups,
  getGroupById,
  createGroup,
  deleteGroup
};
