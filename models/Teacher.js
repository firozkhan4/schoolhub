import { Sequelize, DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';

const Teacher = sequelize.define(
  'Teacher',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },

    schoolId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'schools',
        key: 'id',
      },
      onDelete: 'SET NULL',
    },

    employeeId: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },

    department: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: [2, 100],
      },
    },

    subjectSpecialization: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: [2, 100],
      },
    },

    qualification: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: [2, 200],
      },
    },

    yearsOfExperience: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 0,
        max: 50,
      },
    },

    hireDate: {
      type: DataTypes.DATE,
      allowNull: true,
      validate: {
        isDate: true,
      },
    },

    salary: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      validate: {
        min: 0,
      },
    },

    isClassTeacher: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    classTeacherOfGrade: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
      validate: {
        len: [0, 1000],
      },
    },

    awardsAndCertifications: {
      type: DataTypes.JSON,
      allowNull: true,
    },

    emergencyContact: {
      type: DataTypes.JSON,
      allowNull: true,
      validate: {
        isValidEmergencyContact(value) {
          if (value && typeof value !== 'object') {
            throw new Error('Emergency contact must be a valid JSON object');
          }
        },
      },
    },
  },
  {
    tableName: 'teachers',
    timestamps: true,

    indexes: [
      {
        fields: ['department'],
      },
      {
        fields: ['subjectSpecialization'],
      },
      {
        fields: ['isClassTeacher'],
      },
      {
        fields: ['classTeacherOfGrade'],
      },
    ],

    hooks: {
      beforeCreate: (teacher) => {
        ['department', 'subjectSpecialization', 'qualification'].forEach((field) => {
          if (teacher[field]) teacher[field] = teacher[field].trim();
        });
      },

      beforeUpdate: (teacher) => {
        ['department', 'subjectSpecialization', 'qualification'].forEach((field) => {
          if (teacher.changed(field) && teacher[field]) {
            teacher[field] = teacher[field].trim();
          }
        });
      },
    },
  }
);

// ====== ASSOCIATIONS ======
Teacher.associate = function(models) {
  Teacher.belongsTo(models.User, {
    foreignKey: 'userId',
    as: 'user',
  });

  Teacher.belongsTo(models.School, {
    foreignKey: 'schoolId',
    as: 'school',
  });

  Teacher.hasMany(models.Class, {
    foreignKey: 'teacherId',
    as: 'classes',
  });
};

export default Teacher;

