import { Router } from "express";
import clienteController from "../controllers/clienteController.js";

const clienteRoutes = Router();

clienteRoutes.post("/", clienteController.criar);
clienteRoutes.get("/", clienteController.listar);
clienteRoutes.delete("/:id", clienteController.deletar);
clienteRoutes.put("/:id", clienteController.editar);

export default clienteRoutes;