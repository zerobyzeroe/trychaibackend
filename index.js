// console.log("masti purt");
require('dotenv').config()
const express = require('express');
const app = express();
const port = 5000;
// console.log(`Hello ${process.env.PORT}`)
const kn="this is me";
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/masti',(req,res)=>{
    res.send("masti putr");
})
app.get('/login',(req,res)=>{
    res.send('<h1>Bkl mkbt/<h1>');
})
app.get('/github',(req,res)=>{
    res.send(kn);
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`);
});