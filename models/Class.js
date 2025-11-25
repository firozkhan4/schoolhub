import { Sequelize, DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';

const Class = sequelize.define('Class', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  // UI uses "name", backend uses "className"
  className: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true }
  },

  // UI wants array of sections
  sections: {
    type: DataTypes.JSON,   // or ARRAY(DataTypes.STRING) for Postgres
    defaultValue: [],
    allowNull: false,
    validate: {
      isArray(value) {
        if (!Array.isArray(value)) {
          throw new Error("sections must be an array");
        }
      }
    }
  },

  classCode: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { notEmpty: true }
  },

  gradeLevel: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true }
  },

  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 100 }
  },

  currentStrength: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: { min: 0 }
  },

  teacherId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: { model: 'teachers', key: 'id' }
  },

  schoolId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'schools', key: 'id' }
  },

  term: {
    type: DataTypes.ENUM('fall', 'spring', 'summer', 'full-year'),
    defaultValue: 'full-year'
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },

  startDate: {
    type: DataTypes.DATE,
    allowNull: false
  },

  endDate: {
    type: DataTypes.DATE,
    allowNull: true,
    validate: {
      isAfterStart(value) {
        if (value && this.startDate && value <= this.startDate) {
          throw new Error("endDate must be after startDate");
        }
      }
    }
  },

  // Virtual field for UI → "name"
  name: {
    type: DataTypes.VIRTUAL,
    get() {
      return this.className;
    }
  }

}, {
  tableName: 'classes',
  timestamps: true,
  indexes: [
    { unique: true, fields: ['classCode'] },
    { fields: ['gradeLevel'] },
    { fields: ['teacherId'] },
    { fields: ['schoolId'] },
    { fields: ['isActive'] },
    { fields: ['term'] }
  ]
});

// Associations
Class.associate = function(models) {
  Class.belongsTo(models.Teacher, { foreignKey: 'teacherId', as: 'teacher' });
  Class.belongsTo(models.School, { foreignKey: 'schoolId', as: 'school' });
  Class.belongsToMany(models.Student, {
    through: 'ClassEnrollments',
    foreignKey: 'classId',
    otherKey: 'studentId',
    as: 'students'
  });
};

export default Class;

