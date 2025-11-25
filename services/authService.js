import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import UserRepository from "../repositries/userRepository.js"

class AuthService {
  constructor() {
    this.userRepository = new UserRepository();
    this.jwtSecret = process.env.JWT_SECRET || 'your-fallback-secret-key';
    this.jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';
  }

  async login(email, password) {
    try {
      // Input validation
      if (!email || !password) {
        return {
          success: false,
          error: 'Email and password are required',
          statusCode: 400
        };
      }

      // Find user with password hash
      const userResult = await this.userRepository.findByEmail(email, true);

      if (!userResult.success) {
        return {
          success: false,
          error: 'Invalid email or password',
          statusCode: 401
        };
      }

      const user = userResult.data;

      // Check if user is active
      if (!user.isActive) {
        return {
          success: false,
          error: 'Account is deactivated. Please contact administrator.',
          statusCode: 403
        };
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

      if (!isPasswordValid) {
        return {
          success: false,
          error: 'Invalid email or password',
          statusCode: 401
        };
      }

      // Check if email is verified (optional based on your requirements)
      // if (!user.emailVerified) {
      //   return {
      //     success: false,
      //     error: 'Please verify your email before logging in',
      //     statusCode: 403
      //   };
      // }

      // Update last login
      await this.userRepository.updateLastLogin(user.id);

      // Generate JWT token
      const token = this.generateToken(user);

      // Prepare user data for response (exclude sensitive fields)
      const userData = this.sanitizeUser(user);

      return {
        success: true,
        data: {
          user: userData,
          token,
          expiresIn: this.jwtExpiresIn
        },
        statusCode: 200
      };

    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: 'Internal server error during login',
        statusCode: 500
      };
    }
  }

  async register(userData) {
    try {
      const { email, password, firstName, lastName, role, schoolId, grade, section } = userData;

      // Check if user already exists
      const existingUser = await this.userRepository.findByEmail(email);
      if (existingUser.success) {
        return {
          success: false,
          error: 'User with this email already exists',
          statusCode: 409
        };
      }

      // Hash password
      const saltRounds = 12;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Create user
      const newUser = await this.userRepository.create({
        firstName,
        lastName,
        email,
        passwordHash,
        role: role || 'student',
        schoolId,
        grade,
        section,
        emailVerified: false // Set to true if you have email verification
      });

      if (!newUser.success) {
        return {
          success: false,
          error: newUser.error,
          statusCode: 400
        };
      }

      // Generate token for immediate login after registration
      const token = this.generateToken(newUser.data);

      const userData = this.sanitizeUser(newUser.data);

      return {
        success: true,
        data: {
          user: userData,
          token,
          expiresIn: this.jwtExpiresIn
        },
        statusCode: 201
      };

    } catch (error) {
      console.error('Registration error:', error);
      return {
        success: false,
        error: 'Internal server error during registration',
        statusCode: 500
      };
    }
  }

  async verifyToken(token) {
    try {
      const decoded = jwt.verify(token, this.jwtSecret);

      // Check if user still exists and is active
      const userResult = await this.userRepository.findById(decoded.id);

      if (!userResult.success || !userResult.data.isActive) {
        return {
          success: false,
          error: 'Invalid token or user not found',
          statusCode: 401
        };
      }

      return {
        success: true,
        data: {
          user: this.sanitizeUser(userResult.data),
          decoded
        },
        statusCode: 200
      };

    } catch (error) {
      return {
        success: false,
        error: 'Invalid or expired token',
        statusCode: 401
      };
    }
  }

  async changePassword(userId, currentPassword, newPassword) {
    try {
      const userResult = await this.userRepository.findById(userId, true);

      if (!userResult.success) {
        return {
          success: false,
          error: 'User not found',
          statusCode: 404
        };
      }

      const user = userResult.data;

      // Verify current password
      const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.passwordHash);

      if (!isCurrentPasswordValid) {
        return {
          success: false,
          error: 'Current password is incorrect',
          statusCode: 401
        };
      }

      // Hash new password
      const saltRounds = 12;
      const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);

      // Update password
      const updateResult = await this.userRepository.updateById(userId, {
        passwordHash: newPasswordHash
      });

      if (!updateResult.success) {
        return {
          success: false,
          error: 'Failed to update password',
          statusCode: 500
        };
      }

      return {
        success: true,
        data: { message: 'Password updated successfully' },
        statusCode: 200
      };

    } catch (error) {
      console.error('Change password error:', error);
      return {
        success: false,
        error: 'Internal server error during password change',
        statusCode: 500
      };
    }
  }

  generateToken(user) {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      schoolId: user.schoolId
    };

    return jwt.sign(payload, this.jwtSecret, {
      expiresIn: this.jwtExpiresIn
    });
  }

  sanitizeUser(user) {
    const { passwordHash, forgetPasswordToken, forgetPasswordExpires, ...sanitizedUser } = user.toJSON ? user.toJSON() : user;
    return sanitizedUser;
  }
}

export default AuthService;
