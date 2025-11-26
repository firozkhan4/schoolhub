import Repository from './repository.js'
import { Teacher, User } from '../models/index.js'

export default class TeacherRepository extends Repository {
  constructor() {
    super(Teacher)
  }

  async findAllWithName() {
    return await Teacher.findAll({
      include: [
        {
          model: User,
          as: "user",
          attributes: ['firstName', 'lastName', 'email']
        }
      ]
    });
  }
}

