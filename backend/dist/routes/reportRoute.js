"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes = express_1.default.Router();
// Controllers
const ReportController_1 = require("../controllers/ReportController");
routes.get("/:googleId", ReportController_1.getUserReportById);
// routes.post("/", validateDataSchema(reportSchema), createUserReport);
routes.post("/:googleId", ReportController_1.createUserReport);
exports.default = routes;
