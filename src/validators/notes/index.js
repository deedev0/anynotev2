const InvariantError = require('../../exceptions/InvariantError');
const { PostNotePayloadSchema, PatchNotePayloadSchema, PutNotePayloadSchema } = require('./schema');

const NoteValidator = {
  validatePostNotePayload: (payload) => {
    const validationResult = PostNotePayloadSchema.validate(payload);

    if (validationResult.error) {
      throw new InvariantError(validationResult.error.message);
    }
  },
  validatePatchNotePayload: (payload) => {
    const validationResult = PatchNotePayloadSchema.validate(payload);

    if (validationResult.error) {
      throw new InvariantError(validationResult.error.message);
    }
  },
  validatePutNotePayload: (payload) => {
    const validationResult = PutNotePayloadSchema.validate(payload);

    if (validationResult.error) {
      throw new InvariantError(validationResult.error.message);
    }
  },
};

module.exports = NoteValidator;
