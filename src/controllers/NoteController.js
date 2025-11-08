const NoteValidator = require('../validators/notes');
const NoteService = require('../services/postgres/NoteService');
const InvariantError = require('../exceptions/InvariantError');

const noteService = new NoteService();

const create = async (request, response) => {
  if (!request.body) throw new InvariantError('Request body is required');
  NoteValidator.validatePostNotePayload(request.body);
  const { title, content, tags, isPinned, isArchived } = request.body;
  const owner = request.user.id;

  const note = await noteService.createNote({ title, content, tags, isPinned, isArchived, owner });
  
  return response.status(201).send({
    status: 'success',
    message: 'New note added',
    data: {
      noteId: note.id
    },
  });

}

const getAll = async (request, response) => {
  const owner = request.user.id;
  const notes =  await noteService.getAllNotes(owner);
  return response.send({ 
    status: 'success',
    notes,
   });
}

const getById = async (request, response) => {
  const owner = request.user.id;
  const note =  await noteService.getNoteById(request.params.id, owner);
  return response.send({ 
    status: 'success',
    note,
   });
}

const patchById = async (request, response) => {
  if (!request.body) throw new InvariantError('Request body is required');
  NoteValidator.validatePatchNotePayload(request.body);
  const owner = request.user.id;
  const id = request.params.id;
  const { title, content, tags, isPinned, isArchived } = request.body;

  const dataToPatch = {};
  if (title) dataToPatch.title = title;
  if (content) dataToPatch.content = content;
  if (tags) {
    if (tags.length !== 0) dataToPatch.tags = tags
  };
  if (isPinned !== undefined) dataToPatch.isPinned = isPinned;
  if (isArchived !== undefined) dataToPatch.isArchived = isArchived;

  if (Object.keys(dataToPatch).length === 0) {
    throw new InvariantError('Data to update not exist');
  }

  await noteService.verifyNoteOwner(id, owner);

  const noteId = await noteService.patchNoteById(id, dataToPatch);

  return response.send({ 
    status: 'success',
    message: 'Note updated successfully',
    data: {
      noteId,
    },
  });
}

const updateById = async (request, response) => {
  if (!request.body) throw new InvariantError('Request body is required');
  NoteValidator.validatePutNotePayload(request.body);
  const owner = request.user.id;
  const id = request.params.id;
  const { title, content, tags, isPinned, isArchived } = request.body;

  await noteService.verifyNoteOwner(id, owner);

  const noteId = await noteService.updateNoteById(id, { title, content, tags, isPinned, isArchived } );

  return response.send({ 
    status: 'success',
    message: 'Note updated successfully',
    data: {
      noteId,
    },
  });
}

const deleteById = async (request, response) => {
  const id = request.params.id;
  const owner = request.user.id;

  await noteService.verifyNoteOwner(id, owner);

  const noteId = await noteService.deleteNoteById(id);
    return response.send({ 
      status: 'success',
      data: {
        noteId,
      },
   });
}


module.exports = {getAll, create, getById, patchById, updateById, deleteById};
