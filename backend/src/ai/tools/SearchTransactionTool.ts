import { z } from "zod";
import { tool } from "langchain";

import { getUserTransactions } from "../../controllers/TransactionController";

export const agentContextSchema = z.object({
    googleId: z.string().min(1)
});

export const SearchTransactionTool = tool(
    async (_input, runtime) => {
        const { googleId } = agentContextSchema.parse(runtime.context);
        const userTransactions = await getUserTransactions(googleId);

        return { userTransactions };
    },
    {
        name: "search_transaction",
        description: "Consulta o resumo das transações registradas pelo usuário autenticado nos últimos 30 dias.",
        schema: z.object({})
    }
);
