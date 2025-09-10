import express, { NextFunction, Request, Response } from "express";
import globalErrorHandler from "./middleware/globalErrorHandler";
import router from "./routes/routes";

const app = express();

app.use(express.json());

app.use(router);

app.use(globalErrorHandler);

export default app;
