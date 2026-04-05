const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
} = require('../controllers/recordController');

router.get('/', auth, role('viewer', 'analyst', 'admin'), getRecords);

router.post('/', auth, role('admin'), createRecord);

router.put('/:id', auth, role('admin'), updateRecord);

router.delete('/:id', auth, role('admin'), deleteRecord);

module.exports = router;