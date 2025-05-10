// // import mongoose from "mongoose";
// // import validator from "validator";

// // const reservationSchema = new mongoose.Schema({
// //   firstName: {
// //     type: String, // Add the 'type' property
// //     required: [true, "First name is required"], // Use an array to specify required with a message
// //     minLength: [3, "First name must contain at least 3 characters!"], // Corrected property name
// //     maxLength: [30, "First name cannot exceed 30 characters!"], // Corrected property name
// //   },

// //   lastName: {
// //     type: String,
// //     required: [true, "Last name is required"], // Use an array for message
// //     minLength: [3, "Last name must contain at least 3 characters!"],
// //     maxLength: [30, "Last name cannot exceed 30 characters!"],
// //   },

// //   email: {
// //     type: String,
// //     required: [true, "Email is required"],
// //     validate: [validator.isEmail, "Provide a valid email"], // Validator function for email
// //   },

// //   phone: {
// //     type: String, // Use 'String' instead of 'Number' for proper min/max length validation
// //     required: [true, "Phone number is required"],
// //     minLength: [7, "Phone number must contain at least 7 digits!"], // Corrected property name
// //     maxLength: [10, "Phone number must contain at most 10 digits!"], // Corrected property name
// //   },

// //   time: {
// //     type: String,
// //     required: [true, "Time is required"],
// //   },

// //   date: {
// //     type: String,
// //     required: [true, "Date is required"],
// //   },
// // });

// // export const Reservation = mongoose.model("Reservation", reservationSchema);



// import mongoose from "mongoose";
// import validator from "validator";

// const reservationSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: [true, "First name is required"],
//     minLength: [3, "First name must contain at least 3 characters!"],
//     maxLength: [30, "First name cannot exceed 30 characters!"],
//   },

//   lastName: {
//     type: String,
//     required: [true, "Last name is required"],
//     minLength: [3, "Last name must contain at least 3 characters!"],
//     maxLength: [30, "Last name cannot exceed 30 characters!"],
//   },

//   email: {
//     type: String,
//     required: [true, "Email is required"],
//     validate: [validator.isEmail, "Provide a valid email"],
//   },

//   phone: {
//     type: String, // No additional validation
//     required: [true, "Phone number is required"],
//   },

//   time: {
//     type: String, // No additional validation
//     required: [true, "Time is required"],
//   },

//   date: {
//     type: String, // No additional validation
//     required: [true, "Date is required"],
//   },
// });

// export const Reservation = mongoose.model("Reservation", reservationSchema);

import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "First name is required"],
    minLength: [3, "First name must contain at least 3 characters!"],
    maxLength: [30, "First name cannot exceed 30 characters!"],
  },

  lastName: {
    type: String,
    required: [true, "Last name is required"],
    minLength: [3, "Last name must contain at least 3 characters!"],
    maxLength: [30, "Last name cannot exceed 30 characters!"],
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    validate: [validator.isEmail, "Provide a valid email"],
  },

  phone: {
    type: String,
    required: [true, "Phone number is required"],
  },

  time: {
    type: String,
    required: [true, "Time is required"],
  },

  date: {
    type: String,
    required: [true, "Date is required"],
  },
});

export const Reservation = mongoose.model("Reservation", reservationSchema);
