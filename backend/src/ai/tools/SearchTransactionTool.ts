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
        description: "Essa ferramenta é responsável por buscar as transações do usuário autenticado.",
        schema: z.object({})
    }
);