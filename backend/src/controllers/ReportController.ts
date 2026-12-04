import mongoose from "mongoose";
import { Request, Response } from "express"
import UserModel from "../models/User";
import ReportModel from "../models/Report";
import { agent } from "../ai/agent";
import { agentContextSchema } from "../ai/tools/SearchTransactionTool";


export const getUserReportById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { googleId } = req.params;

        const user = await UserModel.findOne({ googleId });

        if(!user) {
            console.error("Usuário não foi encontrado");
            res.status(404).json({ errors: ["Erro, não foi possivel encontrar usuário."]});
            return;
        }

        const userReport = await ReportModel.find({ googleId })
            .sort({ date: -1 })
            .limit(1)
            .exec();

        res.status(200).json({
            userReport
        });
    }
    catch(error) {
        console.error("Erro do servidor, tente novamente", error)
        res.status(500).json({ errors: ["Erro do servidor, tente novamente."]})
        return;
    }
}

export const createUserReport = async (req: Request, res: Response): Promise<void> => {
    
}