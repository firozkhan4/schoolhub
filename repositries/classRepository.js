import Repository from "./repository.js";
import { Class } from '../models/index.js'

class ClassRepository extends Repository {
  constructor() {
    super(Class);
  }

  async search(query) {
    try {
      const result = await this.model.findAll({
        where: {
          name: {
            [this.model.sequelize.Op.like]: `%${query}%`
          }
        }
      });

      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async paginated(offset = 0, limit = 10) {
    try {
      const result = await this.model.findAndCountAll({
        offset,
        limit,
        order: [["createdAt", "DESC"]]
      });

      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async updateStatus(id, status) {
    try {
      const updateRes = await this.updateById(id, { status });

      if (!updateRes.success) {
        return updateRes;
      }

      return { success: true, data: updateRes.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

export default ClassRepository;
