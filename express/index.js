import express from "express"

const app=express()
const PORT=3000
app.get("/", (req, res)=> {
    res.send("스마트 팩토리 문서 서버 동작 중입니다")
})
app.get("/hello", (req, res)=> {
    res.send("안녕하세요. Express 서버입니다.")
})
app.get("/about", (req, res)=> {
    res.send("제조 현장 문서 디지털화 API 서버")
})
app.listen(PORT, ()=> {
    console.log(`server runing at ${PORT}`)
})