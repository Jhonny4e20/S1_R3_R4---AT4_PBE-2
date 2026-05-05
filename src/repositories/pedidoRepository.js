import { connection } from "../configs/Database.js";

const pedidoRepository = {

    //CRIAR PEDIDO
    criar: async (pedido, itens) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            if (!itens || !Array.isArray(itens) || itens.length === 0) {
                throw new Error("Itens obrigatórios");
            }

            const [rowsPed] = await conn.execute(
                `INSERT INTO pedidos (ClienteId, SubTotal, Status)
                 VALUES (?, ?, ?)`,
                [pedido.clienteId, pedido.subTotal, pedido.status]
            );

            const pedidoId = rowsPed.insertId;

            for (const item of itens) {
                await conn.execute(
                    `INSERT INTO itens_pedido
                     (PedidoId, ProdutoId, Quantidade, ValorItem)
                     VALUES (?, ?, ?, ?)`,
                    [pedidoId, item.produtoId, item.quantidade, item.valorItem]
                );
            }

            await conn.commit();
            return { id: pedidoId };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    //LISTAR
    selecionar: async () => {
        const [rows] = await connection.execute(`
            SELECT 
                p.Id,
                p.ClienteId,
                p.SubTotal,
                p.Status,
                p.DataCad,
                COUNT(i.Id) AS TotalItens
            FROM pedidos p
            LEFT JOIN itens_pedido i ON i.PedidoId = p.Id
            GROUP BY 
                p.Id, p.ClienteId, p.SubTotal, p.Status, p.DataCad
        `);

        return rows;
    },

    //ADICIONAR ITEM
    adicionarItem: async (pedidoId, item) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            await conn.execute(
                `INSERT INTO itens_pedido 
                (PedidoId, ProdutoId, Quantidade, ValorItem)
                VALUES (?, ?, ?, ?)`,
                [pedidoId, item.produtoId, item.quantidade, item.valorItem]
            );

            const [rows] = await conn.execute(
                `SELECT SUM(Quantidade * ValorItem) AS subTotal
                 FROM itens_pedido WHERE PedidoId = ?`,
                [pedidoId]
            );

            const subTotal = rows[0].subTotal || 0;

            await conn.execute(
                `UPDATE pedidos SET SubTotal = ? WHERE Id = ?`,
                [subTotal, pedidoId]
            );

            await conn.commit();
            return { pedidoId, subTotal };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    //EDITAR ITEM
    editarItem: async (itemId, quantidade) => {
    const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            const [rows] = await conn.execute(
                `SELECT PedidoId FROM itens_pedido WHERE Id = ?`,
                [itemId]
            );

        //validação
            if (!rows || rows.length === 0) {
                throw new Error("ITEM_NOT_FOUND");
            }

            const pedidoId = rows[0].PedidoId;

        //atualiza
            await conn.execute(
                `UPDATE itens_pedido SET Quantidade = ? WHERE Id = ?`,
                [quantidade, itemId]
            );

        //recalcula subtotal
            const [totalRows] = await conn.execute(
                `SELECT SUM(Quantidade * ValorItem) AS subTotal
                FROM itens_pedido WHERE PedidoId = ?`,
                [pedidoId]
            );

            const subTotal = totalRows[0].subTotal || 0;

            await conn.execute(
                `UPDATE pedidos SET SubTotal = ? WHERE Id = ?`,
                [subTotal, pedidoId]
            );

            await conn.commit();

            return { pedidoId, subTotal };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    //REMOVER ITEM
    removerItem: async (itemId) => {
    const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            const [rows] = await conn.execute(
                `SELECT PedidoId FROM itens_pedido WHERE Id = ?`,
                [itemId]
            );

        //validação
            if (!rows || rows.length === 0) {
                throw new Error("ITEM_NOT_FOUND");
            }
    
            const pedidoId = rows[0].PedidoId;

        //deleta
            await conn.execute(
                `DELETE FROM itens_pedido WHERE Id = ?`,
                [itemId]
            );

        //recalcula subtotal
            const [totalRows] = await conn.execute(
                `SELECT SUM(Quantidade * ValorItem) AS subTotal
                FROM itens_pedido WHERE PedidoId = ?`,
                [pedidoId]
            );

            const subTotal = totalRows[0].subTotal || 0;

            await conn.execute(
                `UPDATE pedidos SET SubTotal = ? WHERE Id = ?`,
                [subTotal, pedidoId]
            );

            await conn.commit();

            return { pedidoId, subTotal };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    deletar: async (pedidoId) => {
    const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            //valida ID
            if (!pedidoId) {
                throw new Error("PEDIDO_ID_INVALID");
            }

            //verifica se pedido existe
            const [pedido] = await conn.execute(
                `SELECT Id FROM pedidos WHERE Id = ?`,
                [pedidoId]
            );

            if (!pedido || pedido.length === 0) {
                throw new Error("PEDIDO_NOT_FOUND");
            }

            //remove pedido
            const [result] = await conn.execute(
                `DELETE FROM pedidos WHERE Id = ?`,
                [pedidoId]
            );

            await conn.commit();

            return result;

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    //ATUALIZAR STATUS
    atualizarStatus: async (pedidoId, status) => {
        const [result] = await connection.execute(
            `UPDATE pedidos SET Status = ? WHERE Id = ?`,
            [status, pedidoId]
        );

        return result;
    }

};

export default pedidoRepository;
