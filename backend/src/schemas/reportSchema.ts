import { z } from "zod";

export const reportSchema = z.object({
    userId: z.string(),
    content: z.string(),
    date: z.date()
})