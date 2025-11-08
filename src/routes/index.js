const express = require('express');

const usersRouter = require('./users');
const authenticationsRouter = require('./authentications');
const notesRouter = require('./notes');

const router = express.Router();

router.use(usersRouter);
router.use(authenticationsRouter);
router.use(notesRouter);

module.exports = router;
