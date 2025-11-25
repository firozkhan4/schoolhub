import UserRepository from "../repositries/userRepository.js"
import bcrypt from "bcryptjs";

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async create(userData) {
    try {
      const {
        firstName,
        lastName,
        email,
        password,
        role,
        schoolId
      } = userData;

      // Validation checks
      if (!firstName || !lastName || !email || !password) {
        throw new Error("First name, last name, email, and password are required fields");
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error("Invalid email format");
      }

      // Password strength validation
      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters long");
      }

      // // Phone validation (if provided)
      // if (phone && !/^\d{10}$/.test(phone)) {
      //   throw new Error("Phone number must be a 10-digit number");
      // }

      // Check if user already exists with the same email
      const existingUser = await this.userRepository.findByEmail(email);
      if (existingUser.success) {
        throw new Error("User with this email already exists");
      }

      // Set default role if not provided
      const userRole = role || 'user';

      const saltRounds = 12;
      const hashPassword = await bcrypt.hash(password, saltRounds)

      // Create user
      const user = await this.userRepository.create({
        firstName,
        lastName,
        email,
        passwordHash: hashPassword,
        role: userRole,
        schoolId,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      // Remove password from returned user object
      const { passwordHash: _, ...userWithoutPassword } = user;

      return userWithoutPassword

    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async getAll(filters = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        role,
        isActive,
        search
      } = filters;

      const users = await this.userRepository.findAll({
        page: parseInt(page),
        limit: parseInt(limit),
        role,
        isActive,
        search
      });

      // Remove passwords from all user objects
      const usersWithoutPasswords = users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });

      return {
        success: true,
        message: "Users retrieved successfully",
        data: usersWithoutPasswords,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: users.length
        }
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null,
        pagination: null
      };
    }
  }

  async getById(userId) {
    try {
      if (!userId) {
        throw new Error("User ID is required");
      }

      const user = await this.userRepository.findById(userId);

      if (!user) {
        throw new Error("User not found");
      }

      // Remove password from returned user object
      const { password, ...userWithoutPassword } = user;

      return {
        success: true,
        message: "User retrieved successfully",
        data: userWithoutPassword
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async update(userId, updateData) {
    try {
      if (!userId) {
        throw new Error("User ID is required");
      }

      // Check if user exists
      const existingUser = await this.userRepository.findById(userId);
      if (!existingUser) {
        throw new Error("User not found");
      }

      // If email is being updated, check for duplicates
      if (updateData.email && updateData.email !== existingUser.email) {
        const userWithEmail = await this.userRepository.findByEmail(updateData.email);
        if (userWithEmail) {
          throw new Error("Another user with this email already exists");
        }
      }

      // If password is being updated, validate it
      if (updateData.password) {
        if (updateData.password.length < 6) {
          throw new Error("Password must be at least 6 characters long");
        }
        // Note: In real application, hash the password before updating
      }

      // Update user
      const updatedUser = await this.userRepository.update(userId, {
        ...updateData,
        updatedAt: new Date()
      });

      // Remove password from returned user object
      const { password, ...userWithoutPassword } = updatedUser;

      return {
        success: true,
        message: "User updated successfully",
        data: userWithoutPassword
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async delete(userId) {
    try {
      if (!userId) {
        throw new Error("User ID is required");
      }

      // Check if user exists
      const existingUser = await this.userRepository.findById(userId);
      if (!existingUser) {
        throw new Error("User not found");
      }

      await this.userRepository.delete(userId);

      return {
        success: true,
        message: "User deleted successfully",
        data: null
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async getByEmail(email) {
    try {
      if (!email) {
        throw new Error("Email is required");
      }

      const user = await this.userRepository.findByEmail(email);

      if (!user) {
        throw new Error("User not found");
      }

      // Remove password from returned user object
      const { password, ...userWithoutPassword } = user;

      return {
        success: true,
        message: "User retrieved successfully",
        data: userWithoutPassword
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async changeStatus(userId, isActive) {
    try {
      if (!userId) {
        throw new Error("User ID is required");
      }

      // Check if user exists
      const existingUser = await this.userRepository.findById(userId);
      if (!existingUser) {
        throw new Error("User not found");
      }

      const updatedUser = await this.userRepository.update(userId, {
        isActive,
        updatedAt: new Date()
      });

      // Remove password from returned user object
      const { password, ...userWithoutPassword } = updatedUser;

      return {
        success: true,
        message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
        data: userWithoutPassword
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null
      };
    }
  }

  async getByRole(role) {
    try {
      if (!role) {
        throw new Error("Role is required");
      }

      const users = await this.userRepository.findByRole(role);

      // Remove passwords from all user objects
      const usersWithoutPasswords = users.map(user => {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      });

      return {
        success: true,
        message: `Users with role ${role} retrieved successfully`,
        data: usersWithoutPasswords,
        count: users.length
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
        data: null,
        count: 0
      };
    }
  }
}

export default UserService;
