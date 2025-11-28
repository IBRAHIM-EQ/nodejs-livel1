const express = require('express')
const app = express()
const port = 3000
const mongoose = require('mongoose');
const Mydata = require('./models/mydatashema');

app.use(express.urlencoded({ extended: true }));



app.get('/', (req, res) => {
    res.sendFile('./views/home.html', { root: __dirname })
})

app.get('/index.html', (req, res) => {
    res.send('<h1>This data sent saccess</h1>')
})


mongoose.connect("mongodb+srv://kingebrahim00000_db_user:f7THGq0JJtKKAh19@cluster0.jfkkt7l.mongodb.net/all-data?appName=Cluster0").then(() => {
    app.listen(port, () => {
        console.log(`http://localhost:${port}`);
    });
})
    .catch((err) => {
        console.log(err);
    });


app.post('/', (req, res) => {
    console.log(req.body);

    const mydata = new Mydata(req.body);

    mydata.save().then(() => {
        res.redirect('/index.html');
    }).catch((err) => {
        console.log(err);
    });


})

