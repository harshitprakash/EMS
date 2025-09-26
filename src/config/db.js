const mongooes = require('mongoose');

const connectDB = async()=>{
    try{
        await mongooes.connect(process.env.MONGO_URI,{
            useNewURLParser:true,
            useUnifiedTopology:true
        });
        console.log("connected to DB");
    }
    catch(err){
        console.log("Failed to connect to DB",err.message);
        process.exit(1);
    }
}

module.exports = connectDB;