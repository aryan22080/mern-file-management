const express = require('express');
const router = express.Router();
const upload = require('../middleware/Upload');
const auth = require('../middleware/auth');
const { 
  uploadFile, 
  getFiles, 
  deleteFile, 
  downloadFile 
} = require('../Controllers/fileController');

// All routes are protected
router.use(auth);

router.post('/upload', upload.single('file'), uploadFile);
router.get('/', getFiles);
router.delete('/:id', deleteFile);
router.get('/download/:id', downloadFile);

module.exports = router;