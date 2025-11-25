import Repository from './repository.js';
import { User } from '../models/index.js';

class UserRepository extends Repository {
  constructor() {
    super(User);
  }

  async findByEmail(email, includePassword = false) {
    const attributes = includePassword
      ? { exclude: [] } // Include all fields including passwordHash
      : { exclude: ['passwordHash', 'forgetPasswordToken', 'forgetPasswordExpires'] };

    return await this.findOne({ email }, { attributes });
  }

  async findActiveByEmail(email) {
    return await this.findOne({
      email,
      isActive: true
    });
  }

  async updateLastLogin(userId) {
    return await this.updateById(userId, {
      lastLogin: new Date()
    });
  }

  async verifyUserEmail(userId) {
    return await this.updateById(userId, {
      emailVerified: true
    });
  }

  async setResetToken(userId, token) {
    return await this.updateById(userId, {
      forgetPasswordToken: token,
      forgetPasswordExpires: new Date(Date.now() + 3600000) // 1 hour
    });
  }

  async clearResetToken(userId) {
    return await this.updateById(userId, {
      forgetPasswordToken: null,
      forgetPasswordExpires: null
    });
  }

  async findByResetToken(token) {
    return await this.findOne({
      forgetPasswordToken: token,
      forgetPasswordExpires: {
        [this.model.sequelize.Op.gt]: new Date()
      }
    });
  }
}

export default UserRepository;
