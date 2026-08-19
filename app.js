require("dotenv").config();
const express = require("express");
const confessionRoutes = require("./routes/confessions");

const app = express();
app.use(express.json());
app.use("/api/v1/confessions", confessionRoutes);

const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => console.log(`running on ${port}`));
}

module.exports = app;
