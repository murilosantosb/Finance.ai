import { Request, Response } from "express"
import UserModel from "../models/User";
import ReportModel from "../models/Report";
import { agent } from "../ai/agent";
import { AIMessage } from "@langchain/core/messages";


export const getUserReportById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { googleId } = req.params;

        const user = await UserModel.findOne({ googleId });

        if(!user) {
            console.error("Usuário não foi encontrado");
            res.status(404).json({ errors: ["Erro, não foi possivel encontrar usuário."]});
            return;
        }

        const userReport = await ReportModel.find({ userId: googleId })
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
    try {

        const { googleId } = req.params;

        const user = await UserModel.findOne({ googleId });

        if(!user) {
            console.error("Usuário não foi encontrado!");
            res.status(404).json({ errors: ["Usuário não foi encontrado."] });
            return;
        }

        const response = await agent.invoke(
            { messages: [{ role: "user", content: "Consulte minhas transações dos últimos 30 dias e gere meu relatório financeiro conforme as instruções. Use somente os dados disponíveis, não invente informações e informe eventuais limitações. Destaque os principais resultados e apresente recomendações práticas compatíveis com os dados." }] },
            { context: { googleId } }
        );

        const aiResponse = response.messages
            .filter((message) => AIMessage.isInstance(message))
            .at(-1);

        const content = aiResponse?.text;

        if (!content?.trim()) {
            throw new Error("A IA não retornou conteúdo para o relatório.");
        }

        const newReport = await ReportModel.create({ userId: googleId, content, date: new Date() });

        res.status(201).json(newReport);

    }
    catch(error) {
        console.error("Erro do servidor tente novamente mais tarde.");
        res.status(500).json({ errors: ["Erro do servidor tente novamente mais tarde."] });
        return;
    }
}
