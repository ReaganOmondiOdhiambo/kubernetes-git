import express from "express";


const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req,res)=>{
    res.json({
        message:"Hello fron Reagans container!",
        service:"Hello - node",
        pod: process.env.POD_NAME || "unknown",
        time: new Date().toISOString()
    });
})


app.get("/readyz", (res,req)=>{
    res.statusCode(200).send("Ready")
})


app.get("/healthz", (res,req)=>{
    res.statusCode(200).send("Alive")
})

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);

})