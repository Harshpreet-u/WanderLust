// class ExpressError extends Error {
//     constructor(statusCode, message) {
//         super(message);
//         this.statusCode = statusCode;
//         //this.message = message;
//     }
// }

// module.exports = ExpressError;

class ExpressError extends Error {
    constructor(statusCode, message) {
        super(message); // sets the error message
        this.statusCode = statusCode;
    }
}

module.exports = ExpressError;
