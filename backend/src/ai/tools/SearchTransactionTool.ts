import { z } from "zod";
import { tool } from "langchain";

export const SearchTransactionTool = tool(
    async ({ userId }) => {
        
    },
    {
        name: "search_transaction",
        description: "Essa ferramenta é responsável por buscar as transações do usuário por ID.",
        schema: z.object({
            userId: z.string().describe("ID do usuário.")
        })
    }
)