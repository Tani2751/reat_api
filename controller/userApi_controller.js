import { User } from "../dbscheme/usersSchema.js";
import successResponse from "../utilis/successResponse.js";



export async function getUser(req, res, next) {
    try {
        const data = await User.find();
        successResponse(res, 200, "users fetched successfully", data)
    } catch (error) {
        next(error)
    }
}

export async function createUser(req, res, next) {
    try {
        console.log(req.body);
        const data = await User.create(req.body);
        res.status(201).json(data);
        successResponse(res, 201, 'user created successfully')
    } catch (error) {
        next(error)
    }
}



export async function updateUser(req, res, next) {
    try {
        console.log(req.body, '30', "updaet user running");
        const data = await User.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if (!data) new ErrorResponse("user not found", 404)
        successResponse(res, 200, "user updated successfully", data)
    } catch (error) {        
        next(error)
    }
};



export async function deleteUser(req, res, next) {
    try {
        console.log(req.body);
        await User.findByIdAndDelete(req.params.id);
        successResponse(res, 204, 'user deleted')
    } catch (error) {
        next(error)
    }
}

