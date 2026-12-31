import express from "express"

const app=express()
const PORT=3000
app.get("/user", (req, res)=>{
    res.send(" GET 방식 요청입니다.")
})
app.post("/user", (req, res)=>{
    res.send("POST 방식 요청입니다.")
})
app.put("/user", (req, res)=>{
     res.send("PUT 방식 요청입니다")
})
app.delete("/user", (req, res)=>{
     res.send("DELETE 방식 요청입니다. ")
})
app.listen(PORT, ()=>{
     console.log(`server runing at http://localhost:${PORT}/user`)
})