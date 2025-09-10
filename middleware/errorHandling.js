// const {constant} = require('../constant')

// const errorHandler = (err, req, res, next) => {
//     // Corrected: Use 'statusCode' with a capital 'C'
//     const response = res.statusCode ? res.statusCode : 500;

//     res.status(response);
//     switch(statusCode){
//         case constant.UNAUTHORISED:
//             res.json({
//           title: "UNAUTHORISED",
//           message: err.message,
//          "stackTrack": err.stack
//         });
//         case constant.FORBIDDEN:
//             res.json({
//                 title : 'FORBIDDEN',
//                 message : 'err.messege',
//                 stackTrace : err.stack
//             });
//         case constant.VALIDATION_ERROR:
//             res.json({
//                 title : 'VALIDATION_ERROR',
//                 message : 'err.messege',
//                 stackTrace : err.stack
//             });
//         case constant.NOT_FOUND:
//             res.json({
//                 title : 'NOT_FOUND',
//                 message : 'err.messege',
//                 stackTrace : err.stack
//             });
//         case constant.SERVER_ERROR:
//             res.json({
//                 title : 'SERVER_ERROR',
//                 message : 'err.messege',
//                 stackTrace : err.stack
//             });
//         default:
//             console.log(`All are good !`)


//     }

      
// };

// module.exports = errorHandler;






// middleware/errorHandling.js
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  res.status(statusCode).json({
    success: false,
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = errorHandler;
