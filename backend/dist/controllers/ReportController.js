"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserReport = exports.getUserReportById = void 0;
const User_1 = __importDefault(require("../models/User"));
const Report_1 = __importDefault(require("../models/Report"));
const agent_1 = require("../ai/agent");
const getUserReportById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { googleId } = req.params;
        const user = yield User_1.default.findOne({ googleId });
        if (!user) {
            console.error("Usuário não foi encontrado");
            res.status(404).json({ errors: ["Erro, não foi possivel encontrar usuário."] });
            return;
        }
        const userReport = yield Report_1.default.find({ googleId })
            .sort({ date: -1 })
            .limit(1)
            .exec();
        res.status(200).json({
            userReport
        });
    }
    catch (error) {
        console.error("Erro do servidor, tente novamente", error);
        res.status(500).json({ errors: ["Erro do servidor, tente novamente."] });
        return;
    }
});
exports.getUserReportById = getUserReportById;
const createUserReport = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { googleId } = req.params;
        const date = Date.now();
        const user = yield User_1.default.findOne({ googleId });
        if (!user) {
            console.error("Usuário não foi encontrado!");
            res.status(404).json({ errors: ["Usuário não foi encontrado."] });
            return;
        }
        const response = yield agent_1.agent.invoke({ messages: [{ role: "user", content: "Consulte minhas transações e gere meu relatório financeiro conforme as instruções. Use somente os dados disponíveis, não invente informações e informe eventuais limitações. Destaque os principais resultados e apresente recomendações práticas compatíveis com os dados." }] }, { context: { googleId } });
        // const newReport = await ReportModel.create(
        //     [{ googleId, response, date}]
        // );
        res.status(201).json(response);
    }
    catch (error) {
        console.error("Erro do servidor tente novamente mais tarde.");
        res.status(500).json({ errors: ["Erro do servidor tente novamente mais tarde."] });
        return;
    }
});
exports.createUserReport = createUserReport;
