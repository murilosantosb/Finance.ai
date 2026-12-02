require("dotenv").config();

import { ChatGroq } from "@langchain/groq";
import { createAgent } from "langchain";

const model = new ChatGroq({
    model: process.env.GROQ_MODEL || "openai/gpt-oss-20b"
})

export const agent = createAgent({
    model,
    tools: [],
    systemPrompt: `
        
    `
})