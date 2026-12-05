import express from "express";

import { reportSchema } from "../schemas/reportSchema";

const routes = express.Router();


// Controllers
import { getUserReportById, createUserReport } from "../controllers/ReportController";
import { validateDataSchema } from "../middlewares/validate";

routes.get("/:googleId", getUserReportById);
// routes.post("/", validateDataSchema(reportSchema), createUserReport);
routes.post("/:googleId", createUserReport);

export default routes;