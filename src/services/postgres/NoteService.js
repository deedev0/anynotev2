const db = require('../../models');
const bcrypt = require('bcrypt');
const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');
const { nanoid } = require('nanoid');
const AuthenticationError = require('../../exceptions/AuthenticationError');
const { where } = require('sequelize');

class NoteService {
  async createNote({ title, content, tags, isPinned, isArchived, owner }) {
    const id = `note-${nanoid(16)}`;

    const note = await db.Note.create({
      id,
      title,
      content,
      tags,
      isPinned,
      isArchived,
      owner,
    });

    return note;
  };

  async getAllNotes(owner) {
    const notes = await db.Note.findAll({ where: { owner }});
    return notes;
  }
  
  async getNoteById(id, owner) {
    const note = await this.verifyNoteOwner(id, owner);
    return note;
  }

  async patchNoteById(id, dataToPatch) {
    const [_, note] = await db.Note.update(dataToPatch, { where: { id }, returning: true });
    return note[0].id;
  }

  async verifyNoteOwner(id, owner) {
    const note = await db.Note.findOne({ where: { id, owner } });
    if (!note) throw new NotFoundError('Note not found');
    return note;
  }

  async updateNoteById(id, dataToUpdate) {
    const [_, note] = await db.Note.update(dataToUpdate, { where: { id }, returning: true });
    return note[0].id;
  }

  async deleteNoteById(id) {
    const deletedRows = await db.Note.destroy({ where: { id } });

    if (deletedRows === 0) throw new NotFoundError('NoteId not found');

    return id;
  }
}

module.exports = NoteService;
