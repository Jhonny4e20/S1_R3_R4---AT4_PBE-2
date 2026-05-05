import express from "express";
import pedidoController from "../controllers/pedidoController.js";

const router = express.Router();

//pedido
router.post("/", pedidoController.criar);
router.get("/", pedidoController.listar);
router.delete("/:pedidoId", pedidoController.deletar);

//itens pedido
router.post("/:pedidoId/item", pedidoController.adicionarItem);
router.put("/item/:itemId", pedidoController.editarItem);
router.delete("/item/:itemId", pedidoController.removerItem);

//status
router.patch("/:pedidoId/status", pedidoController.atualizarStatus);

export default router;