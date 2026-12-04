import express from "express"

const routes = express()

//Routes
import userRoutes from "./userRoute";
import transactionRoutes from "./transactionRoute";
import categoryRoutes from "./categoryRoute";
import reportRoutes from "./reportRoute";

routes.use("/api/users", userRoutes);
routes.use("/api/transaction", transactionRoutes);
routes.use("/api/category", categoryRoutes);
routes.use("/api/report", reportRoutes)

routes.get("/", (req,res) => {
    res.send("API Working!");
})


export default routes;