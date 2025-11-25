import { DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';

const School = sequelize.define('School', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  schoolName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 255]
    }
  },
  city: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  state: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  country: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'India',
    validate: {
      notEmpty: true
    }
  },
  contact: {
    type: DataTypes.STRING(15),
    allowNull: false,
    validate: {
      is: /^[\+]?[1-9][\d]{0,15}$/ // Basic phone number validation
    }
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  pincode: {
    type: DataTypes.STRING(10),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  website: {
    type: DataTypes.STRING(255),
    allowNull: true,
    validate: {
      isUrl: true
    }
  },
  affiliatedTo: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  affiliationNo: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true
    }
  },
  studentsCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  teachersCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  nonTeachingStaffCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  classLevels: {
    type: DataTypes.ENUM(
      'Primary',
      'Elementary',
      'Middle',
      'High School',
      'Senior Secondary',
      'Primary to High School',
      'Primary to Senior Secondary',
      'All Levels'
    ),
    allowNull: false,
    defaultValue: 'Primary'
  },
  schoolMedium: {
    type: DataTypes.ENUM(
      'Hindi',
      'English',
      'Regional',
      'Hindi & English',
      'Multiple'
    ),
    allowNull: false,
    defaultValue: 'Hindi'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  establishedYear: {
    type: DataTypes.INTEGER,
    allowNull: true,
    validate: {
      min: 1800,
      max: new Date().getFullYear()
    }
  },
  schoolType: {
    type: DataTypes.ENUM(
      'Government',
      'Private',
      'Aided',
      'International',
      'Boarding',
      'Day School'
    ),
    defaultValue: 'Private'
  }
}, {
  tableName: 'schools',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['affiliationNo']
    },
    {
      fields: ['city']
    },
    {
      fields: ['state']
    },
    {
      fields: ['affiliatedTo']
    },
    {
      fields: ['isActive']
    },
    {
      fields: ['schoolMedium']
    }
  ],
  hooks: {
    beforeCreate: (school) => {
      // Normalize data
      if (school.schoolName) {
        school.schoolName = school.schoolName.trim();
      }
      if (school.email) {
        school.email = school.email.toLowerCase().trim();
      }
      if (school.website && !school.website.startsWith('http')) {
        school.website = `https://${school.website}`;
      }
    },
    beforeUpdate: (school) => {
      if (school.changed('email') && school.email) {
        school.email = school.email.toLowerCase().trim();
      }
      if (school.changed('website') && school.website && !school.website.startsWith('http')) {
        school.website = `https://${school.website}`;
      }
    }
  }
});

//
// // Instance methods
// School.prototype.getTotalStaff = function() {
//   return this.teachersCount + this.nonTeachingStaffCount;
// };
//
// School.prototype.getStudentTeacherRatio = function() {
//   if (this.teachersCount === 0) return null;
//   return (this.totalStudents / this.teachersCount).toFixed(2);
// };
//
// School.prototype.getAddress = function() {
//   return `${this.city}, ${this.state}, ${this.country} - ${this.pincode}`;
// };
//
// // Class methods
// School.findByCity = function(city) {
//   return this.findAll({
//     where: { city, isActive: true }
//   });
// };
//
// School.findByAffiliation = function(affiliatedTo) {
//   return this.findAll({
//     where: { affiliatedTo, isActive: true }
//   });
// };
//
// School.getSchoolsStats = async function() {
//   const stats = await this.findAll({
//     attributes: [
//       [sequelize.fn('COUNT', sequelize.col('sid')), 'totalSchools'],
//       [sequelize.fn('SUM', sequelize.col('totalStudents')), 'totalStudents'],
//       [sequelize.fn('SUM', sequelize.col('teachersCount')), 'totalTeachers'],
//       [sequelize.fn('AVG', sequelize.col('totalStudents')), 'avgStudentsPerSchool']
//     ],
//     where: { isActive: true }
//   });
//
//   return stats[0];
// };
//

export default School;
