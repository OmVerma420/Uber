import app from './app.js'
import {connectDB} from './db/connectDB.js'


connectDB()
.then( ()=>{
    app.listen(process.env.PORT)
})
.catch((err)=> {
    console.error('MongoDB connection failed',err)
})