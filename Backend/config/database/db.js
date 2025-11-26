
const mongoose = require ('mongoose');

const connectToDB =() =>{
    try{
     mongoose.connect(process.env.DB_CONNECT);
        console.log("MongoDB is Connected Successfully.");
    }
    catch(error){
        console.error("MongoDB Connection Error.", error.message);
        process.exit(1);
    }
}

module.exports = connectToDB;