const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const teacherRoutes = require("./routes/teacherRoutes");
const positionRoutes = require("./routes/positionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", teacherRoutes);
app.use("/api", positionRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});