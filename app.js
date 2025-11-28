const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');


app.get('/', (req, res) => {
  res.sendFile('./views/home.html', { root: __dirname })
})


mongoose.connect("mongodb+srv://kingebrahim00000_db_user:f7THGq0JJtKKAh19@cluster0.jfkkt7l.mongodb.net/all-data?appName=Cluster0").then(() => {
  app.listen(port, () => {
    console.log(`http://localhost:${port}`);
  });
 })
 .catch((err) => {
   console.log(err);
 });