import TeacherService from "../services/teacherService.js";

export default class TeacherController {
  constructor() {
    this.teacherService = new TeacherService();
  }

  // -----------------------------
  // GET ALL TEACHERS
  // -----------------------------
  async getAll(req, res) {
    try {
      const teachers = await this.teacherService.getAll();
      res.status(200).json({
        success: true,
        data: teachers,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // -----------------------------
  // GET TEACHER BY ID
  // -----------------------------
  async getById(req, res) {
    try {
      const { id } = req.params;
      const teacher = await this.teacherService.getById(id);

      if (!teacher) {
        return res.status(404).json({
          success: false,
          message: "Teacher not found",
        });
      }

      res.status(200).json({
        success: true,
        data: teacher,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // -----------------------------
  // CREATE TEACHER
  // -----------------------------
  async create(req, res) {
    try {
      const newTeacher = await this.teacherService.create(req.body);

      res.status(201).json({
        success: true,
        message: "Teacher created successfully",
        data: newTeacher,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // -----------------------------
  // UPDATE TEACHER
  // -----------------------------
  async update(req, res) {
    try {
      const { id } = req.params;
      const updatedTeacher = await this.teacherService.update(id, req.body);

      if (!updatedTeacher) {
        return res.status(404).json({
          success: false,
          message: "Teacher not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Teacher updated successfully",
        data: updatedTeacher,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // -----------------------------
  // DELETE TEACHER
  // -----------------------------
  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await this.teacherService.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: "Teacher not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Teacher deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

