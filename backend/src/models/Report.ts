import mongoose, { Schema } from "mongoose";

const ReportSchema = new Schema({
    userId: { type: String, required: true },
    content: { type: String, required: true },
    date: { type: Date, required: true }
})

const ReportModel = mongoose.model("Report", ReportSchema);

export default ReportModel;