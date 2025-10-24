import { User } from "../dbscheme/usersSchema.js";
import ErrorResponse from "../utilis/errorResponse.js";
import successResponse from "../utilis/successResponse.js";


export async function loginUser(req, res, next) {
    console.log(req.body);
    const {email, password} = req.body;
    try {
        const userExisted = await User.findOne({email: email})
        console.log(!userExisted, '11');
        if (!userExisted) {
           return next(new ErrorResponse("user doesn't exist!", 400))
        }
        successResponse(res, 200, "logged in successfully!")
    } catch (error) {
        console.log(error, '14');        
        next(error)
    }
}