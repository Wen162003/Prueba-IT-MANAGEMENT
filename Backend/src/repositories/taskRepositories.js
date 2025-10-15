import taskModel from "../models/tanksModel.js";

class taskRepository {
  async createTask(taskData) {
    return await taskModel.create(taskData);
  }

  async getAllTask() {
    return await taskModel.findAll();
  }

  async getTaskById(id) {
    return await taskModel.findByPk(id);
  }

  async updateTask(id, taskData) {
    const task = await taskModel.findByPk(id);
    if (task) {
      return await task.update(taskData);
    }
  }

  async updateStatus(id, status) {
    const task = await taskModel.findByPk(id);
    if (task) {
      return await task.update(status);
    }
  }

  async deleteTask(id) {
    const task = await taskModel.findByPk(id);
    if (task) {
      await task.destroy();
      return true;
    }
  }
}

export default new taskRepository();
