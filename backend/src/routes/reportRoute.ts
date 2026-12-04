import express from "express";

const routes = express.Router();

// Controllers
import { getUserReportById } from "../controllers/ReportController";

routes.get("/:googleId", getUserReportById);

export default routes;