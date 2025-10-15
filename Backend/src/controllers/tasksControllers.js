import taskService from "../services/taskServices.js";

class taskControllers {
  async getAll(req, res) {
    try {
      const tasks = await taskService.getAll();
      res.status(200).json({
        success: true,
        data: tasks,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message: err.message || "Error al obtener las tareas",
      });
    }
  }

  async getTaskId(req, res) {
    try {
      const task = await taskService.getTaskId(req.params.id);
      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada",
        });
      }
      res.status(200).json({
        success: true,
        data: task,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Error al obtener la tarea",
      });
    }
  }

  async create(req, res) {
    try {
      const task = await taskService.create(req.body);
      res.status(201).json({
        success: true,
        message: "Tarea creada con éxito",
        data: task,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Error al crear la tarea",
      });
    }
  }

  async update(req, res) {
    try {
      const task = await taskService.updated(req.params.id, req.body);
      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada",
        });
      }
      res.status(200).json({
        success: true,
        message: "Tarea actualizada correctamente",
        data: task,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Error al actualizar la tarea",
      });
    }
  }

  async delete(req, res) {
    try {
      const task = await taskService.delete(req.params.id);
      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada",
        });
      }
      res.status(200).json({
        success: true,
        message: "Tarea eliminada con éxito",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Error al eliminar la tarea",
      });
    }
  }

  async changeStatus(req, res) {
    try {
      const task = await taskService.changeStatus(req.params.id, req.body);
      if (!task) {
        return res.status(404).json({
          success: false,
          message: "Tarea no encontrada",
        });
      }
      res.status(200).json({
        success: true,
        message: "Estado de la tarea actualizado correctamente",
        data: task,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message || "Error al cambiar el estado de la tarea",
      });
    }
  }
}

export default new taskControllers();
