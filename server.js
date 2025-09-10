require('dotenv').config();
const express = require("express");
const errorHandler = require('./middleware/errorHandling.js');
const app = express();
const contactRoutes = require("./routes/mycontactsroute.js"); 
const { connectDB } = require('./connectDB/connection.js');

const mongoURI = process.env.MONGO_URI;
console.log("uri", mongoURI);

app.use(express.json());

app.use("/api/contacts", contactRoutes);  
app.use(errorHandler);

connectDB(mongoURI);

const port = 3000;
app.listen(port, () => {
  console.log(`Server listening at port: ${port}`);
});
