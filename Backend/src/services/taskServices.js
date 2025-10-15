import taskRepository from "../repositories/taskRepositories.js";

class taskService {
  async getAll() {
    return await taskRepository.getAllTask();
  }
  async getTaskId(id) {
    return await taskRepository.getTaskById(id);
  }
  async create(taskData) {
    return await taskRepository.createTask(taskData);
  }
  async updated(id, taskData) {
    return await taskRepository.updateTask(id, taskData);
  }
  async delete(id) {
    return await taskRepository.deleteTask(id);
  }
  async changeStatus(id, status) {
    const task = await taskRepository.getTaskById(id);
    if (task) {
      const newTask = {
        name: task.name,
        age: task.age,
        status: status,
      };
      return await taskRepository.updateTask(id, newTask);
    }
  }
}
export default new taskService();
