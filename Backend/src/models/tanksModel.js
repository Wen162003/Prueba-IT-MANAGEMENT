import sequelize from "../config/dataBase.js";

import { DataTypes } from "sequelize";

const tasks = sequelize.define("tasks", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

export default tasks;
