const mongoose=require('mongoose');

async function connectDB() {
    const mongoUri=process.env.MONGODB_URI;
    if(!mongoUri){
        throw new Error('MOMGODB_URI is not set in the enviroment.')

    }
    await mongoose.connect(mongoUri);
    console.log('MongoDb connected.')
    
}
module.exports=connectDB;