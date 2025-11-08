const Joi = require('joi');

const PostNotePayloadSchema = Joi.object({
  title: Joi.string().required(),
  content: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).required(),
  isPinned: Joi.boolean(),
  isArchived: Joi.boolean(),
});

const PatchNotePayloadSchema = Joi.object({
  title: Joi.string().optional().allow(''),
  content: Joi.string().optional().allow(''),
  tags: Joi.alternatives().try(
    Joi.array().items(Joi.string()),
    Joi.valid(null),
    Joi.array().length(0)
  ).optional(),
  isPinned: Joi.boolean(),
  isArchived: Joi.boolean(),
});

const PutNotePayloadSchema = Joi.object({
  title: Joi.string().required(),
  content: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).required(),
  isPinned: Joi.boolean(),
  isArchived: Joi.boolean(),
});

module.exports = { PostNotePayloadSchema, PatchNotePayloadSchema, PutNotePayloadSchema };
