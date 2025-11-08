const express = require('express');
const NoteController = require('../controllers/NoteController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/api/notes', authMiddleware, NoteController.create);
router.get('/api/notes', authMiddleware, NoteController.getAll);

router.get('/api/notes/:id', authMiddleware, NoteController.getById);
router.patch('/api/notes/:id', authMiddleware, NoteController.patchById);
router.put('/api/notes/:id', authMiddleware, NoteController.updateById);
router.delete('/api/notes/:id', authMiddleware, NoteController.deleteById);

module.exports = router;
