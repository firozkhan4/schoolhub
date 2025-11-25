import ClassRepository from '../repositries/classRepository.js'

export default class ClassService {
  constructor() {
    this.classRepository = new ClassRepository()
  }

  async getAll() {
    return await this.classRepository.findAll();
  }

  async getById(id) {
    return await this.classRepository.findById(id);
  }

  async create(data) {
    return await this.classRepository.create(data);
  }

  async update(id, data) {
    return await this.classRepository.update(id, data);
  }

  async delete(id) {
    return await this.classRepository.delete(id);
  }

  async search(query) {
    return await this.classRepository.search(query);
  }

  async paginated(page, limit) {
    const offset = (page - 1) * limit;

    const { rows, count } = await this.classRepository.paginated(offset, limit);

    return {
      page,
      total: count,
      limit,
      data: rows
    };
  }

  async updateStatus(id, status) {
    return await this.classRepository.update(id, { status });
  }
}
