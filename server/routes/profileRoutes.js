const router = require('express').Router();
const { protect } = require('../middleware/authentication'); // match Daisy's real file/export name
const { getMe, updateMe } = require('../controllers/profileController');

router.get('/me', protect, getMe);
router.patch('/me', protect, updateMe);

module.exports = router;