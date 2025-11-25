import ClassService from '../services/classService.js'

export default class ClassController {
  constructor() {
    this.classService = new ClassService()

    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
    this.search = this.search.bind(this);
    this.paginated = this.paginated.bind(this);
    this.updateStatus = this.updateStatus.bind(this);
  }

  async getAll(req, res) {
    try {
      const classes = await this.classService.getAll();
      res.json({ success: true, data: classes });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getById(req, res) {
    try {
      const id = req.params.id;
      const classData = await this.classService.getById(id);

      if (!classData) {
        return res.status(404).json({ success: false, message: "Class not found" });
      }

      res.json({ success: true, data: classData });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async create(req, res) {
    try {
      const payload = req.body;
      const newClass = await this.classService.create(payload);

      res.status(201).json({ success: true, data: newClass });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async update(req, res) {
    try {
      const id = req.params.id;
      const payload = req.body;

      const updated = await this.classService.update(id, payload);

      if (!updated) {
        return res.status(404).json({ success: false, message: "Class not found" });
      }

      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async delete(req, res) {
    try {
      const id = req.params.id;

      const deleted = await this.classService.delete(id);

      if (!deleted) {
        return res.status(404).json({ success: false, message: "Class not found" });
      }

      res.json({ success: true, message: "Class deleted successfully" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async search(req, res) {
    try {
      const query = req.query.q || "";
      const results = await this.classService.search(query);

      res.json({ success: true, data: results });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async paginated(req, res) {
    try {
      const page = parseInt(req.params.page) || 1;
      const limit = 10;

      const result = await this.classService.paginated(page, limit);

      res.json({ success: true, ...result });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async updateStatus(req, res) {
    try {
      const id = req.params.id;
      const { status } = req.body;

      const updated = await this.classService.updateStatus(id, status);

      if (!updated) {
        return res.status(404).json({ success: false, message: "Class not found" });
      }

      res.json({ success: true, data: updated });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
}
