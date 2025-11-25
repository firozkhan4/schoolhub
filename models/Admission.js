import { Sequelize, DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';

const Admission = sequelize.define('Admission', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  applicationNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true,
      len: [5, 20]
    }
  },
  academicYear: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [4, 9]
    }
  },
  gradeApplied: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 10]
    }
  },
  applicationDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    validate: {
      isDate: true
    }
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 50]
    }
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 50]
    }
  },
  dateOfBirth: {
    type: DataTypes.DATE,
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
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      len: [10, 15]
    }
  },
  address: {
    type: DataTypes.JSON,
    allowNull: false,
    validate: {
      isValidAddress(value) {
        if (!value || typeof value !== 'object') {
          throw new Error('Address must be a valid JSON object');
        }
        if (!value.street || !value.city || !value.state || !value.pincode) {
          throw new Error('Address must contain street, city, state, and pincode');
        }
      }
    }
  },
  parentInfo: {
    type: DataTypes.JSON,
    allowNull: false,
    validate: {
      isValidParentInfo(value) {
        if (!value || typeof value !== 'object') {
          throw new Error('Parent info must be a valid JSON object');
        }
        if (!value.fatherName && !value.motherName) {
          throw new Error('At least one parent name is required');
        }
      }
    }
  },
  previousSchool: {
    type: DataTypes.JSON,
    allowNull: true,
    validate: {
      isValidPreviousSchool(value) {
        if (value && typeof value !== 'object') {
          throw new Error('Previous school must be a valid JSON object');
        }
      }
    }
  },
  documents: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: [],
    validate: {
      isValidDocuments(value) {
        if (value && !Array.isArray(value)) {
          throw new Error('Documents must be an array');
        }
      }
    }
  },
  applicationType: {
    type: DataTypes.ENUM('new', 'transfer', 're-admission'),
    defaultValue: 'new'
  },
  category: {
    type: DataTypes.ENUM('general', 'sc', 'st', 'obc', 'other'),
    defaultValue: 'general'
  },
  status: {
    type: DataTypes.ENUM(
      'draft',
      'submitted',
      'under_review',
      'shortlisted',
      'approved',
      'rejected',
      'waitlisted',
      'admitted',
      'enrolled',
      'cancelled'
    ),
    defaultValue: 'draft'
  },
  admissionTestScore: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    validate: {
      min: 0,
      max: 100
    }
  },
  interviewScore: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    validate: {
      min: 0,
      max: 100
    }
  },
  overallScore: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: true,
    validate: {
      min: 0,
      max: 100
    }
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true,
    validate: {
      len: [0, 1000]
    }
  },
  reviewedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  reviewedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    validate: {
      isDate: true
    }
  },
  approvedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  approvedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    validate: {
      isDate: true
    }
  },
  admissionDate: {
    type: DataTypes.DATE,
    allowNull: true,
    validate: {
      isDate: true
    }
  },
  admissionOfferExpiry: {
    type: DataTypes.DATE,
    allowNull: true,
    validate: {
      isDate: true
    }
  },
  feeStructure: {
    type: DataTypes.JSON,
    allowNull: true,
    validate: {
      isValidFeeStructure(value) {
        if (value && typeof value !== 'object') {
          throw new Error('Fee structure must be a valid JSON object');
        }
      }
    }
  },
  paymentStatus: {
    type: DataTypes.ENUM('pending', 'partial', 'paid', 'waived', 'cancelled'),
    defaultValue: 'pending'
  },
  totalFees: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    validate: {
      min: 0
    }
  },
  paidAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  studentId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'students',
      key: 'id'
    }
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  schoolId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'schools',
      key: 'id'
    }
  },
  assignedTo: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
    defaultValue: 'medium'
  },
  source: {
    type: DataTypes.STRING,
    allowNull: true,
    validate: {
      len: [2, 50]
    }
  },
  metadata: {
    type: DataTypes.JSON,
    allowNull: true
  }
}, {
  tableName: 'admissions',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['applicationNumber']
    },
    {
      fields: ['academicYear']
    },
    {
      fields: ['gradeApplied']
    },
    {
      fields: ['status']
    },
    {
      fields: ['applicationDate']
    },
    {
      fields: ['schoolId']
    },
    {
      fields: ['assignedTo']
    },
    {
      fields: ['priority']
    },
    {
      fields: ['email']
    }
  ],
  hooks: {
    beforeCreate: async (admission) => {
      // Generate application number if not provided
      if (!admission.applicationNumber) {
        admission.applicationNumber = await admission.generateApplicationNumber();
      }

      if (admission.firstName) {
        admission.firstName = admission.firstName.trim();
      }
      if (admission.lastName) {
        admission.lastName = admission.lastName.trim();
      }
      if (admission.email) {
        admission.email = admission.email.toLowerCase().trim();
      }
      if (admission.gradeApplied) {
        admission.gradeApplied = admission.gradeApplied.toUpperCase().trim();
      }
    },
    beforeUpdate: (admission) => {
      if (admission.changed('firstName') && admission.firstName) {
        admission.firstName = admission.firstName.trim();
      }
      if (admission.changed('email') && admission.email) {
        admission.email = admission.email.toLowerCase().trim();
      }
    }
  }
});

// Associations
Admission.associate = function(models) {
  Admission.belongsTo(models.School, {
    foreignKey: 'schoolId',
    as: 'school'
  });

  Admission.belongsTo(models.User, {
    foreignKey: 'userId',
    as: 'user'
  });

  Admission.belongsTo(models.Student, {
    foreignKey: 'studentId',
    as: 'student'
  });

  Admission.belongsTo(models.User, {
    foreignKey: 'reviewedBy',
    as: 'reviewer'
  });

  Admission.belongsTo(models.User, {
    foreignKey: 'approvedBy',
    as: 'approver'
  });

  Admission.belongsTo(models.User, {
    foreignKey: 'assignedTo',
    as: 'assignedOfficer'
  });

  // Admission.hasMany(models.AdmissionNote, {
  //   foreignKey: 'admissionId',
  //   as: 'notes'
  // });
  //
  // Admission.hasMany(models.AdmissionPayment, {
  //   foreignKey: 'admissionId',
  //   as: 'payments'
  // });
};

export default Admission;
