import app from "./src/app.js"
import connectDb from "./src/config/dataBase.js"


connectDb();

app.listen(4000, ()=> {
    console.log("Server running on port 3000!!")
})

