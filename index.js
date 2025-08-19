import express from 'express';

const app=express();
const PORT=3000;

app.get('/',(req,res)=>{
    res.send('Server is running on PORT 3000');
})

app.get('/http1',(req,res)=>{
    res.send('Testing the http1 protocol')
})

app.get('/http2',(req,res)=>{
    res.send('Testing the http2 protocol')
});

app.listen(PORT,()=>{
    console.log(`Server is running on PORT ${PORT}`);
})

