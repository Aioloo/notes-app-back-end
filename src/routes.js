import express from 'express';
import { createNotes, deleteNoteById, editNoteById, getNotes, getNotesById } from '../src/controller.js';

const router = express.Router();

router.post('/notes', createNotes);
router.get('/notes', getNotes);
router.get('/notes/:id', getNotesById);
router.get('/notes/:id', deleteNoteById);
router.get('/notes/:id', editNoteById);

export default router;