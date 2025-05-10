// class ErrorHandler extends Error{
//     constructor(message,statusCode){
//         super(message);
//         this.statusCode=statusCode;
//     }
// }
// export const errorMiddleware=(err,req,res,next)=>{
//     err.message=err.message || "Internal Server Error!";
//     err.statusCode=err.statusCode || 500;

//     return res.status(err.statusCode).json({
//         success:false,
//         message:err.message,
//     });
// };

// export default ErrorHandler;


class ErrorHandler extends Error {
    constructor(message, statusCode, data = null) {
        super(message);
        this.statusCode = statusCode;
        this.data = data; // Optional data for additional error context
    }
}

export const errorMiddleware = (err, req, res, next) => {
    err.message = err.message || "Internal Server Error!";
    err.statusCode = err.statusCode || 500;

    const response = {
        success: false,
        message: err.message,
    };

    // Include additional error data if available
    if (err.data) {
        response.data = err.data;
    }

    // Include stack trace and log error in development mode
    if (process.env.NODE_ENV === "development") {
        console.error("Error:", err);
        response.stack = err.stack;
    }

    return res.status(err.statusCode).json(response);
};

export default ErrorHandler;
