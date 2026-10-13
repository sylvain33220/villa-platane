import cors from "cors";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import { env } from "./config/env";
import { errorHandler } from "./middlewares/error.middleware";
import { notFoundHandler } from "./middlewares/not-found.middleware";
import apiRoutes from "./routes";
import cookieParser from "cookie-parser";
const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});
app.use(cookieParser());
app.use((req, _res, next) => {
  console.log("METHOD:", req.method);
  console.log("URL:", req.originalUrl);

  console.log("COOKIE HEADER PRESENT:", Boolean(req.headers.cookie));

  console.log(
    "COOKIE NAMES:",
    Object.keys(req.cookies ?? {}),
  );

  next();
});

app.use("/api", apiLimiter);

app.use("/api", apiRoutes);



// Always keep these last.
app.use(notFoundHandler);
app.use(errorHandler);

export default app;