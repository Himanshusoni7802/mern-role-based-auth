


import mongoose from "mongoose";


const connectDb = async()=>{
      
    try {

        await mongoose.connect(`${process.env.MONGO_URI}/authDbDummy`).then(()=>console.log("database is connected"));


        
    } catch (error) {
        connsole.log(error)
    }
}

export default connectDb ;

