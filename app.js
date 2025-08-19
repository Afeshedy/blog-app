require('dotenv').config();
const express = require('express');
const expressLayout = require('express-ejs-layouts');
const router = require('./routes/main');
const connectDB = require('./utils/db');
const app = express();

const PORT = 4000 || process.env.PORT;
connectDB();

app.use(express.static('public'))

// Templet Engine
app.use(expressLayout)
app.set('layout', './layouts/main')
app.set('view engine', 'ejs')
app.use("", router)


// app.get('/', (req, res) => {
//   res.send('Hello Shesco')
//  })



app.listen(PORT, () => {
  console.log(`App is running on http://localhost:${PORT}`);
});
