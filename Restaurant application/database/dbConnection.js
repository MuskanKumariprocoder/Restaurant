// import mongoose from "mongoose";

//   const dbConnection = () => {
//     mongoose
//     .connect(process.env.MONGO_URI,{
//       dbName:"Restaurant Website",

//     })
//     .then(() => {
//         console.log("Connected to database successfully!");
//     })
//     .catch((error) => {
//         console.log(`Some error occured while connecting to database! ${error}`);
//     });
    
// };
// export default dbConnection;



import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Connected to database successfully!");
    } catch (error) {
        console.error("Error connecting to database:", error.message);
        process.exit(1); // Exit the process in case of an error
    }
};

export default dbConnection;
