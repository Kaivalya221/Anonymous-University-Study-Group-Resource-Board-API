const express = require('express');
const router = express.Router();
const { getGroups, getGroupById, createGroup, deleteGroup } = require('../controllers/groupController');

router.route('/').get(getGroups).post(createGroup);
router.route('/:id').get(getGroupById).delete(deleteGroup);

module.exports = router;
