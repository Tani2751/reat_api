import express, { json } from "express";
import userApiRoute from "./routes/user_routes.js"
import { connectDB } from "./config/db.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRoute from "./routes/auth_routes.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/user", userApiRoute);
app.use(errorHandler);

connectDB().then(() => {
    app.listen(3001, () => {
        console.log('server is running on http://localhost:3001');
    });
});

