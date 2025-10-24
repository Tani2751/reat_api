import ErrorResponse from "../utilis/errorResponse.js";
import { userSchema } from "../validator/userValidator.js";


export const validate = (Schema) => {
    return (req, res, next) => {
        console.log(req.body, "validate running");
        
        const result = Schema.safeParse(req.body)
        if (!result.success) {
            console.log(result.error.issues[0].message, '10')
            return next(new ErrorResponse(result.error.issues[0].message, 400))
        }
        next();
    }
};

