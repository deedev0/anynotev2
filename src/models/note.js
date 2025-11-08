'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Note extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.belongsTo(models.User, {
        foreignKey: 'owner',
        as: 'user',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      });
    }
  }
  Note.init({
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.STRING
      },
      title: {
        allowNull: false,
        type: DataTypes.STRING
      },
      content: {
        allowNull: false,
        type: DataTypes.TEXT
      },
      tags: {
        allowNull: false,
        type: DataTypes.ARRAY(DataTypes.STRING),
      },
      isPinned: {
        allowNull: false,
        defaultValue: false,
        type: DataTypes.BOOLEAN
      },
      isArchived: {
        allowNull: false,
        defaultValue: false,
        type: DataTypes.BOOLEAN
      },
      owner: {
        allowNull: false,
        type: DataTypes.STRING
      },
  }, {
    sequelize,
    modelName: 'Note',
    defaultScope: {
      attributes: { exclude: ['owner'] },
    }
  });
  return Note;
};