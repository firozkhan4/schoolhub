import { sequelize } from "../db/index.js";

class Repository {
  constructor(model) {
    this.model = model;
  }

  // CREATE operations
  async create(data, options = {}) {
    try {
      const result = await this.model.create(data, options);
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async bulkCreate(dataArray, options = {}) {
    try {
      const result = await this.model.bulkCreate(dataArray, options);
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // READ operations
  async findById(id, options = {}) {
    try {
      const result = await this.model.findByPk(id, options);
      if (!result) {
        return { success: false, error: `${this.model.name} not found` };
      }
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async findOne(where = {}, options = {}) {
    try {
      const result = await this.model.findOne({ where, ...options });
      if (!result) {
        return { success: false, error: `${this.model.name} not found` };
      }
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async findAll(where = {}, options = {}) {
    try {
      const queryOptions = Object.keys(where).length > 0 ? { where, ...options } : options;
      const result = await this.model.findAll(queryOptions);
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async findAndCountAll(where = {}, options = {}) {
    try {
      const queryOptions = Object.keys(where).length > 0 ? { where, ...options } : options;
      const result = await this.model.findAndCountAll(queryOptions);
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // UPDATE operations
  async updateById(id, data, options = {}) {
    try {
      const [affectedRows] = await this.model.update(data, {
        where: { id },
        ...options
      });

      if (affectedRows === 0) {
        return { success: false, error: `${this.model.name} not found or no changes made` };
      }

      const updatedRecord = await this.model.findByPk(id);
      return { success: true, data: updatedRecord };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async update(where, data, options = {}) {
    try {
      const [affectedRows] = await this.model.update(data, {
        where,
        ...options
      });

      if (affectedRows === 0) {
        return { success: false, error: 'No records found or no changes made' };
      }

      const updatedRecords = await this.model.findAll({ where });
      return { success: true, data: updatedRecords, affectedRows };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // DELETE operations
  async deleteById(id, options = {}) {
    try {
      const result = await this.model.destroy({
        where: { id },
        ...options
      });

      if (result === 0) {
        return { success: false, error: `${this.model.name} not found` };
      }

      return { success: true, data: { message: `${this.model.name} deleted successfully` } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async delete(where = {}, options = {}) {
    try {
      const result = await this.model.destroy({
        where,
        ...options
      });

      if (result === 0) {
        return { success: false, error: 'No records found' };
      }

      return { success: true, data: { message: `${result} record(s) deleted successfully` } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // COUNT operations
  async count(where = {}) {
    try {
      const count = await this.model.count({ where });
      return { success: true, data: count };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // MAX/MIN operations
  async max(field, where = {}) {
    try {
      const { sequelize } = this.model;
      const max = await this.model.max(field, { where });
      return { success: true, data: max };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async min(field, where = {}) {
    try {
      const min = await this.model.min(field, { where });
      return { success: true, data: min };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // SUM operation
  async sum(field, where = {}) {
    try {
      const sum = await this.model.sum(field, { where });
      return { success: true, data: sum };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // PAGINATION
  async paginate(where = {}, page = 1, limit = 10, options = {}) {
    try {
      const offset = (page - 1) * limit;
      const result = await this.model.findAndCountAll({
        where,
        limit,
        offset,
        ...options
      });

      const totalPages = Math.ceil(result.count / limit);

      return {
        success: true,
        data: {
          items: result.rows,
          pagination: {
            currentPage: page,
            totalPages,
            totalItems: result.count,
            itemsPerPage: limit,
            hasNext: page < totalPages,
            hasPrev: page > 1
          }
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // SOFT DELETE (if model has isActive field)
  async softDelete(id) {
    try {
      const [affectedRows] = await this.model.update(
        { isActive: false },
        { where: { id } }
      );

      if (affectedRows === 0) {
        return { success: false, error: `${this.model.name} not found` };
      }

      return { success: true, data: { message: `${this.model.name} soft deleted successfully` } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async restore(id) {
    try {
      const [affectedRows] = await this.model.update(
        { isActive: true },
        { where: { id } }
      );

      if (affectedRows === 0) {
        return { success: false, error: `${this.model.name} not found` };
      }

      return { success: true, data: { message: `${this.model.name} restored successfully` } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // BULK operations
  async bulkUpdate(where, data) {
    try {
      const [affectedRows] = await this.model.update(data, { where });
      return { success: true, data: { affectedRows } };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
  async startTransaction() {
    // Implementation depends on your ORM (Sequelize, TypeORM, etc.)
    return await sequelize.transaction()
  }

  async commitTransaction(transaction) {
    await transaction.commit();
  }

  async rollbackTransaction(transaction) {
    await transaction.rollback();
  }

}

export default Repository;
