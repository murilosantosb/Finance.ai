require("dotenv").config();

import { ChatGroq } from "@langchain/groq";
import { createAgent } from "langchain";
import { agentContextSchema, SearchTransactionTool } from "./tools/SearchTransactionTool";

const model = new ChatGroq({
    model: process.env.GROQ_MODEL || "openai/gpt-oss-20b"
})

export const agent = createAgent({
    model,
    tools: [SearchTransactionTool],
    contextSchema: agentContextSchema,
    systemPrompt: `
        
    `
})