const express=require('express');

const app=express();
const { chats } = require('./data/data');
// app.use((req,res,next)=>{
//     console.log("You are in the home page:",req.method,req.url);
//     next();
// })
app.get('/', (req, res, next) => {
    res.send(`<h1>Your Api is working</h1>`);
    
});
app.get('/api/chats',(req,res) => {
    res.send(chats);
})
app.get("/api/chats/:id",(req,res) => {
    // console.log(req.params.id);
    const singlechat = chats.find(c => c._id === req.params.id);
    res.send(singlechat);
})
const port=3006;
app.listen(port,()=>{
    console.log(`Your server is waiting at http://localhost:${port}`);
})