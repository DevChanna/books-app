import express from "express";

const app = express()
//It tells Express to automatically parse JSON data from the request body.
app.use(express.json()); 

app.get('/',(req,res)=>{
    res.json({
        message:'Api is running'
    })
})

export default app