import TeacherRepository from "../repositries/teacherRepository.js";
import UserService from "./userService.js";

export default class TeacherService {
  constructor() {
    this.teacherRepository = new TeacherRepository();
    this.userService = new UserService();
  }

  // -----------------------------
  // GET ALL TEACHERS
  // -----------------------------
  async getAll() {
    return await this.teacherRepository.findAllWithName();
  }

  // -----------------------------
  // GET TEACHER BY ID
  // -----------------------------
  async getById(id) {
    return await this.teacherRepository.findById(id);
  }

  // -----------------------------
  // CREATE TEACHER
  // -----------------------------

  async create(data) {
    let user = null;
    try {
      const userPayload = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        role: "teacher",
        schoolId: data.schoolId
      };

      user = await this.userService.create(userPayload);

      console.log(user)

      if (!user.success) {
        throw new Error("User creation failed");
      }

      const teacherPayload = {
        ...data,
        userId: user.data.id
      };

      const teacher = await this.teacherRepository.create(teacherPayload);

      return {
        success: true,
        teacher
      };

    } catch (error) {
      // Optional: delete user if teacher fails
      if (user.success && user.data.id) {
        await this.userService.delete(user.data.id);
      }

      return {
        success: false,
        message: error.message
      };
    }
  }
  // -----------------------------
  // UPDATE TEACHER
  // -----------------------------
  async update(id, data) {
    return await this.teacherRepository.update(id, data);
  }

  // -----------------------------
  // DELETE TEACHER
  // -----------------------------
  async delete(id) {
    return await this.teacherRepository.delete(id);
  }
}

