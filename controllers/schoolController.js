import SchoolService from "../services/schoolService.js";
import UserService from "../services/userService.js";

class SchoolController {
  constructor() {

  }

  async create(req, res) {
    try {
      const schoolData = req.body;

      // Validate required fields
      if (!schoolData.schoolName || !schoolData.schoolEmail) {
        return res.status(400).json({
          success: false,
          message: "School name and email are required fields"
        });
      }

      const schoolService = new SchoolService()

      console.log("SchoolController-1")

      const school = await schoolService.create(schoolData)

      if (school.success) {

        return res.status(201).json({
          success: true,
          message: school.message,
          data: school.data
        });

      } else {
        return res.status(400).json({
          success: false,
          message: school.message,
          error: school.data
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  async getAll(req, res) {
    try {
      const { city, state, country, page, limit } = req.query;

      const filters = {};
      if (city) filters.city = city;
      if (state) filters.state = state;
      if (country) filters.country = country;

      const pagination = {};
      if (page) pagination.page = parseInt(page);
      if (limit) pagination.limit = parseInt(limit);

      const result = await this.schoolService.getAll({ ...filters, ...pagination });

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message,
          data: result.data,
          count: result.count
        });
      } else {
        return res.status(400).json({
          success: false,
          message: result.message,
          error: result.data
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  async getById(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "School ID is required"
        });
      }

      const result = await this.schoolService.getById(id);

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message,
          data: result.data
        });
      } else {
        return res.status(404).json({
          success: false,
          message: result.message,
          error: result.data
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "School ID is required"
        });
      }

      const result = await this.schoolService.update(id, updateData);

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message,
          data: result.data
        });
      } else {
        return res.status(400).json({
          success: false,
          message: result.message,
          error: result.data
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "School ID is required"
        });
      }

      const result = await this.schoolService.delete(id);

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message,
          data: result.data
        });
      } else {
        return res.status(400).json({
          success: false,
          message: result.message,
          error: result.data
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  async getByCity(req, res) {
    try {
      const { city } = req.params;

      if (!city) {
        return res.status(400).json({
          success: false,
          message: "City parameter is required"
        });
      }

      const result = await this.schoolService.getByCity(city);

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message,
          data: result.data,
          count: result.count
        });
      } else {
        return res.status(400).json({
          success: false,
          message: result.message,
          error: result.data
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }

  async getByState(req, res) {
    try {
      const { state } = req.params;

      if (!state) {
        return res.status(400).json({
          success: false,
          message: "State parameter is required"
        });
      }

      const result = await this.schoolService.getAll({ state });

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: `Schools in ${state} retrieved successfully`,
          data: result.data,
          count: result.count
        });
      } else {
        return res.status(400).json({
          success: false,
          message: result.message,
          error: result.data
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
      });
    }
  }
}

export default SchoolController;
