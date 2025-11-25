import { Sequelize, DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },

  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    unique: true,
    references: {
      model: 'users',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },

  admissionNumber: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true,
    validate: { len: [3, 20] }
  },

  admissionDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: { isDate: true }
  },

  gradeLevel: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true, len: [1, 10] }
  },

  section: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: { len: [1, 10] }
  },

  rollNumber: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: { min: 1 }
  },

  dateOfBirth: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    validate: {
      isDate: true,
      isBefore: new Date().toISOString()
    }
  },

  gender: {
    type: DataTypes.ENUM('male', 'female', 'other'),
    allowNull: false
  },

  bloodGroup: {
    type: DataTypes.ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
    allowNull: true
  },

  nationality: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'Indian',
    validate: { len: [2, 50] }
  },

  religion: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: { len: [2, 50] }
  },

  caste: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: { len: [2, 50] }
  },

  address: {
    type: DataTypes.JSONB,
    allowNull: false,
    validate: {
      isValidAddress(value) {
        if (!value || typeof value !== 'object')
          throw new Error('Address must be a valid JSON object');

        const required = ['street', 'city', 'state', 'pincode'];
        required.forEach(field => {
          if (!value[field]) throw new Error(`Address must contain ${field}`);
        });
      }
    }
  },

  contactInfo: {
    type: DataTypes.JSONB,
    allowNull: true,
    validate: {
      isValidContactInfo(value) {
        if (value && typeof value !== 'object')
          throw new Error('Contact info must be a valid JSON object');
      }
    }
  },

  parentInfo: {
    type: DataTypes.JSONB,
    allowNull: false,
    validate: {
      isValidParentInfo(value) {
        if (!value || typeof value !== 'object')
          throw new Error('Parent info must be a valid JSON object');

        if (!value.fatherName && !value.motherName)
          throw new Error('At least one parent name is required');
      }
    }
  },

  emergencyContacts: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: [],
    validate: {
      isValidEmergencyContacts(value) {
        if (value && !Array.isArray(value))
          throw new Error('Emergency contacts must be an array');
      }
    }
  },

  medicalInfo: {
    type: DataTypes.JSONB,
    allowNull: true,
    validate: {
      isValidMedicalInfo(value) {
        if (value && typeof value !== 'object')
          throw new Error('Medical info must be a valid JSON object');
      }
    }
  },

  academicHistory: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: [],
    validate: {
      isValidAcademicHistory(value) {
        if (value && !Array.isArray(value))
          throw new Error('Academic history must be an array');
      }
    }
  },

  extracurricularActivities: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: [],
    validate: {
      isValidActivities(value) {
        if (value && !Array.isArray(value))
          throw new Error('Extracurricular activities must be an array');
      }
    }
  },

  awardsAchievements: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: [],
    validate: {
      isValidAwards(value) {
        if (value && !Array.isArray(value))
          throw new Error('Awards and achievements must be an array');
      }
    }
  },

  attendanceSummary: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: {
      totalDays: 0,
      present: 0,
      absent: 0,
      late: 0,
      percentage: 0
    }
  },

  academicStatus: {
    type: DataTypes.ENUM('active', 'inactive', 'graduated', 'transferred', 'suspended'),
    defaultValue: 'active'
  },

  leavingDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    validate: {
      isDate: true,
      isAfterAdmissionDate(value) {
        if (value && this.admissionDate && value <= this.admissionDate)
          throw new Error('Leaving date must be after admission date');
      }
    }
  },

  leavingReason: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: { len: [0, 200] }
  },

  schoolId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: { model: 'schools', key: 'id' }
  },

  profileImage: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: { isUrl: true }
  },

  documents: {
    type: DataTypes.JSONB,
    allowNull: true,
    defaultValue: []
  },

  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: { len: [0, 1000] }
  }

}, {
  tableName: 'students',
  timestamps: true,

  indexes: [
    { unique: true, fields: ['rollNumber'] },
    { unique: true, fields: ['admissionNumber'] },
    { unique: true, fields: ['userId'] },
    { fields: ['gradeLevel'] },
    { fields: ['section'] },
    { fields: ['academicStatus'] },
    { fields: ['schoolId'] },
    { fields: ['dateOfBirth'] },
    { fields: ['gender'] }
  ],

  hooks: {
    beforeCreate: (student) => {
      if (student.gradeLevel) student.gradeLevel = student.gradeLevel.toUpperCase().trim();
      if (student.section) student.section = student.section.toUpperCase().trim();
    },

    beforeUpdate: (student) => {
      if (student.changed('gradeLevel') && student.gradeLevel)
        student.gradeLevel = student.gradeLevel.toUpperCase().trim();

      if (student.changed('section') && student.section)
        student.section = student.section.toUpperCase().trim();
    }
  }
});

// Associations
Student.associate = function(models) {
  Student.belongsTo(models.User, {
    foreignKey: 'userId',
    as: 'user'
  });

  Student.belongsTo(models.School, {
    foreignKey: 'schoolId',
    as: 'school'
  });
};

export default Student;
