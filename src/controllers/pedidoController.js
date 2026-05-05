import { statusPedido } from "../enums/statusPedido.js";
import { Pedido } from "../models/Pedido.js";
import { ItensPedido } from "../models/ItensPedido.js";
import pedidoRepository from "../repositories/pedidoRepository.js";

const pedidoController = {

    //CRIAR
    criar: async (req, res) => {
        try {
            const { clienteId, itens } = req.body;

            if (!clienteId) {
                return res.status(400).json({ message: "Cliente obrigatório" });
            }

            if (!itens || !Array.isArray(itens) || itens.length === 0) {
                return res.status(400).json({ message: "Itens obrigatórios" });
            }

            const itensPedido = itens.map(item =>
                ItensPedido.criar(item)
            );

            const subTotal = ItensPedido.calcularSubTotalItens(itensPedido);

            const pedido = Pedido.criar({
                clienteId,
                subTotal,
                status: statusPedido.ABERTO
            });

            const result = await pedidoRepository.criar(pedido, itensPedido);

            res.status(201).json({ result });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    //LISTAR
    listar: async (req, res) => {
        try {
            const result = await pedidoRepository.selecionar();
            res.status(200).json({ result });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    //ADICIONAR ITEM
    adicionarItem: async (req, res) => {
        try {
            const { pedidoId } = req.params;
            const item = req.body;

            const result = await pedidoRepository.adicionarItem(pedidoId, item);

            res.status(200).json({ result });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    //EDITAR ITEM
    editarItem: async (req, res) => {
        try {
            const { itemId } = req.params;
            const { quantidade } = req.body;

            const result = await pedidoRepository.editarItem(itemId, quantidade);

            res.status(200).json({ result });

        } catch (error) {

            if (error.message === "ITEM_NOT_FOUND") {
                return res.status(404).json({
                    message: "Item não encontrado"
                });
            }

            res.status(500).json({
                message: "Erro ao editar item",
                errorMessage: error.message
            });
        }
    },

    //REMOVER ITEM
    removerItem: async (req, res) => {
        try {
            const { itemId } = req.params;

            const result = await pedidoRepository.removerItem(itemId);

            res.status(200).json({ result });

        } catch (error) {

            if (error.message === "ITEM_NOT_FOUND") {
                return res.status(404).json({
                    message: "Item não encontrado"
                });
            }

            res.status(500).json({
                message: "Erro ao remover item",
                errorMessage: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const { pedidoId } = req.params;

            const result = await pedidoRepository.deletar(pedidoId);

            res.status(200).json({
                message: "Pedido removido com sucesso",
                result
            });

        } catch (error) {

            if (error.message === "PEDIDO_NOT_FOUND") {
                return res.status(404).json({
                    message: "Pedido não encontrado"
                });
            }

            if (error.message === "PEDIDO_ID_INVALID") {
                return res.status(400).json({
                    message: "ID inválido"
                });
            }

            res.status(500).json({
                message: "Erro ao deletar pedido",
                errorMessage: error.message
            });
        }
    },

    //STATUS
    atualizarStatus: async (req, res) => {
        try {
            const { pedidoId } = req.params;
            const { status } = req.body;

            const result = await pedidoRepository.atualizarStatus(pedidoId, status);

            res.status(200).json({ result });

        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

export default pedidoController;