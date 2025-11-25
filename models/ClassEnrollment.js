import { DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';

const ClassEnrollment = sequelize.define('ClassEnrollment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  classId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'classes',
      key: 'id'
    }
  },
  studentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'students',
      key: 'id'
    }
  },
  enrolledAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'completed', 'dropped'),
    defaultValue: 'active'
  }
}, {
  tableName: 'class_enrollments',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['classId', 'studentId']
    },
    {
      fields: ['status']
    }
  ]
});

export default ClassEnrollment;
