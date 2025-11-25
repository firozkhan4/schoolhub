import { Sequelize, DataTypes } from 'sequelize';
import { sequelize } from '../db/index.js';
import bcrypt from 'bcrypt';

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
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
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  passwordHash: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [60, 60] // BCrypt hash length validation
    }
  },
  role: {
    type: DataTypes.ENUM('student', 'teacher', 'admin', 'school_admin'),
    defaultValue: 'student'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  emailVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  forgetPasswordToken: {
    type: DataTypes.STRING,
    allowNull: true
  },
  forgetPasswordExpires: {
    type: DataTypes.DATE,
    allowNull: true
  },
  lastLogin: {
    type: DataTypes.DATE,
    allowNull: true
  },
  schoolId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "schools",
      key: "id"
    }
  }
}, {
  tableName: 'users',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['email']
    },
    {
      fields: ['role']
    },
    {
      fields: ['isActive']
    },
    {
      fields: ['forgetPasswordToken']
    }
  ],
  hooks: {
    beforeCreate: async (user) => {
      if (user.firstName) {
        user.firstName = user.firstName.trim();
      }
      if (user.lastName) {
        user.lastName = user.lastName.trim();
      }
      if (user.email) {
        user.email = user.email.toLowerCase().trim();
      }
    },
    beforeUpdate: (user) => {
      if (user.changed('email') && user.email) {
        user.email = user.email.toLowerCase().trim();
      }
    }
  }
});

// Virtual field for full name
User.prototype.getFullName = function() {
  return `${this.firstName} ${this.lastName}`;
};

// Instance method to check password
User.prototype.checkPassword = async function(password) {
  return await bcrypt.compare(password, this.passwordHash);
};

// Instance method to set password
User.prototype.setPassword = async function(password) {
  const saltRounds = 12;
  this.passwordHash = await bcrypt.hash(password, saltRounds);
};

// Instance method to generate reset token
User.prototype.generateResetToken = function() {
  const crypto = require('crypto');
  this.forgetPasswordToken = crypto.randomBytes(32).toString('hex');
  this.forgetPasswordExpires = Date.now() + 3600000; // 1 hour
  return this.forgetPasswordToken;
};

// Class method to find by reset token
User.findByResetToken = function(token) {
  return this.findOne({
    where: {
      forgetPasswordToken: token,
      forgetPasswordExpires: {
        [Sequelize.Op.gt]: Date.now()
      }
    }
  });
};

export default User;
