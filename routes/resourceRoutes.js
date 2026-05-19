const express = require('express');
const router = express.Router();
const { addResource, deleteResource } = require('../controllers/resourceController');

router.post('/', addResource);
router.delete('/:id', deleteResource);

module.exports = router;
