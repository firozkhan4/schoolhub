import AuthService from '../services/authService.js';

class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      console.log("AuthController-1")

      const result = await this.authService.login(email, password);

      return res.status(result.statusCode).json({
        success: result.success,
        data: result.data,
        error: result.error
      });

    } catch (error) {
      console.error('Login controller error:', error);
      return res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async register(req, res) {
    try {
      const result = await this.authService.register(req.body);

      return res.status(result.statusCode).json({
        success: result.success,
        data: result.data,
        error: result.error
      });

    } catch (error) {
      console.error('Register controller error:', error);
      return res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async logout(req, res) { }

  async verifyToken(req, res) {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');

      if (!token) {
        return res.status(401).json({
          success: false,
          error: 'No token provided'
        });
      }

      const result = await this.authService.verifyToken(token);

      return res.status(result.statusCode).json({
        success: result.success,
        data: result.data,
        error: result.error
      });

    } catch (error) {
      console.error('Verify token controller error:', error);
      return res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async changePassword(req, res) {
    try {
      const { currentPassword, newPassword } = req.body;
      const userId = req.user.id; // From authentication middleware

      const result = await this.authService.changePassword(userId, currentPassword, newPassword);

      return res.status(result.statusCode).json({
        success: result.success,
        data: result.data,
        error: result.error
      });

    } catch (error) {
      console.error('Change password controller error:', error);
      return res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  async getProfile(req, res) {
    try {
      // req.user is set by authentication middleware
      const user = req.user;

      return res.status(200).json({
        success: true,
        data: {
          user: this.authService.sanitizeUser(user)
        }
      });

    } catch (error) {
      console.error('Get profile controller error:', error);
      return res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }
}

export default AuthController;
