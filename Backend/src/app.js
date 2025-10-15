import express from "express";
import cors from "cors";
import sequelize from "./config/dataBase.js";
import taskRouter from "./router/taskRouter.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/tasks", taskRouter);

sequelize
  .authenticate()
  .then(() => {
    console.log("conectada");

    // Sincronizar modelos con la base de datos
    return sequelize.sync({ alter: false });
  })
  .then(() => {
    console.log("Tablas sincronizadas correctamente");
  })
  .catch((err) =>
    console.error("Error en la conexión o sincronización:", err)
  );

export default app;
