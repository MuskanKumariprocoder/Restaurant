// // // import ErrorHandler from "../error/error.js";
// // // import { Reservation } from "../models/reservationSchema.js";

// // // export const sendReservation=async (req,res,next)=>{
// // //     const{firstName,lastName,email,phone,date,time}=req.body;
// // //     if(firstName||lastName||email||phone||date||time){
// // //         return next(new ErrorHandler("Please fill full resevation form!",400));

// // // }
// // // try{
// // //     await Reservation.create(firstName,lastName,email,phone,date,time);
// // //     res.status(201).json({
// // //         success:true,
// // //         message:"Reservation Sent Successfully!",
// // //     });

// // // } catch(error){
// // //     if(error.name==="ValidationError"){
// // //         const validationErrors=Object.values(error.errors).map(
// // //             (err)=>err.message
// // //         );
// // //         return next(new ErrorHandler(validationErrors.join(","),400));
// // //     }
// // //     return next(error);
// // // }
// // // };


// // export const sendReservation = async (req, res, next) => {
// //     const { firstName, lastName, email, phone, date, time } = req.body;

// //     // Check for missing fields
// //     if (!firstName || !lastName || !email || !phone || !date || !time) {
// //         return next(new ErrorHandler("Please fill full reservation form!", 400));
// //     }

// //     try {
// //         // Create a new reservation
// //         await Reservation.create({ firstName, lastName, email, phone, date, time });
// //         res.status(201).json({
// //             success: true,
// //             message: "Reservation Sent Successfully!",
// //         });
// //     } catch (error) {
// //         // Handle validation errors
// //         if (error.name === "ValidationError") {
// //             const validationErrors = Object.values(error.errors).map((err) => err.message);
// //             return next(new ErrorHandler(validationErrors.join(", "), 400));
// //         }
// //         // Pass any other errors to the error handler
// //         return next(error);
// //     }
// // };


// import ErrorHandler from "../error/error.js";
// import { Reservation } from "../models/reservationSchema.js";

// export const sendReservation = async (req, res, next) => {
//     const { firstName, lastName, email, phone, date, time } = req.body;

//     // Check if any required field is missing
//     if (!firstName || !lastName || !email || !phone || !date || !time) {
//         return next(new ErrorHandler("Please fill full reservation form!", 400));
//     }

//     try {
//         // Create a new reservation
//         await Reservation.create({ firstName, lastName, email, phone, date, time });
//         res.status(201).json({
//             success: true,
//             message: "Reservation Sent Successfully!",
//         });
//     } catch (error) {
//         // Handle Mongoose validation errors
//         if (error.name === "ValidationError") {
//             const validationErrors = Object.values(error.errors).map((err) => err.message);
//             return next(new ErrorHandler(validationErrors.join(", "), 400));
//         }

//         // Pass any other errors to the error handler
//         return next(error);
//     }
// };

import ErrorHandler from "../error/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {
  const { firstName, lastName, email, phone, date, time } = req.body;
  console.log(req.body);

  // Function to check missing fields
  const validateFields = (fields) => {
    for (const [key, value] of Object.entries(fields)) {
      if (!value) return `${key} is required!`;  // If a field is empty, return error message
    }
    return null;  // Return null if all fields are valid
  };

  // Check for missing fields
  const validationError = validateFields({ firstName, lastName, email, phone, date, time });
  if (validationError) {
    return next(new ErrorHandler(validationError, 400));  // Return error if any required field is missing
  }

  try {
    // Create a new reservation
    const reservation = await Reservation.create({ firstName, lastName, email, phone, date, time });
    res.status(201).json({
      success: true,
      message: "Reservation Sent Successfully!",
      data: reservation,  // Optional: Include the created reservation data in the response
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map((err) => err.message);
      return next(new ErrorHandler(validationErrors.join(", "), 400));  // Return validation error messages
    }

    // Handle other errors (e.g., database connection issues)
    return next(error);
  }
};
