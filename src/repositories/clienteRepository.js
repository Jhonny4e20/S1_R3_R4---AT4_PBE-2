import { connection } from "../configs/Database.js";

const clienteRepository = {

    criar: async (cliente, telefone, endereco) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            // CLIENTE
            const [clienteResult] = await conn.execute(
                'INSERT INTO clientes (Nome, Cpf) VALUES (?, ?)',
                [cliente.nome, cliente.cpf]
            );

            const clienteId = clienteResult.insertId;

            // TELEFONE
            await conn.execute(
                'INSERT INTO telefones (IdCliente, Telefone) VALUES (?, ?)',
                [clienteId, telefone.telefone]
            ); 

            // ENDEREÇO
            await conn.execute(
                `INSERT INTO enderecos 
                (IdCliente, complemento, bairro, cidade, uf, cep, numero, logradouro)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [clienteId, endereco.complemento, endereco.bairro, endereco.cidade, endereco.uf, endereco.cep, endereco.numero,endereco.logradouro]
            );

            await conn.commit();
            return { id: clienteId };
        } catch (error) {
            await conn.rollback();
            throw error;
        }
    },

    selecionar: async () => {
        const [rows] = await connection.execute(
            `SELECT *
                FROM clientes AS c 
                INNER JOIN enderecos AS e
	                ON c.id = e.idCliente
                INNER JOIN telefones AS t
	                ON c.id = t.IdCliente`
        );

        return rows;
    },

    deletar: async (id) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            await conn.execute(
                'DELETE FROM telefones WHERE IdCliente = ?',
                [id]
            );

            await conn.execute(
                'DELETE FROM enderecos WHERE IdCliente = ?',
                [id]
            );

            const [result] = await conn.execute(
                'DELETE FROM clientes WHERE Id = ?',
                [id]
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

    editar: async (cliente, telefone, endereco) => {
        const conn = await connection.getConnection();

        try {
            await conn.beginTransaction();

            await conn.execute(
                'UPDATE clientes SET Nome = ?, Cpf = ? WHERE Id = ?',
                [cliente.nome, cliente.cpf, cliente.id]
            );

            await conn.execute(
                'UPDATE telefones SET Telefone = ? WHERE IdCliente = ?',
                [telefone.telefone, cliente.id]
            );

            await conn.execute(
                `UPDATE enderecos SET complemento = ?, bairro = ?, cidade = ?, uf = ?, cep = ?, numero = ?, logradouro = ? WHERE IdCliente = ?`,
                [endereco.complemento, endereco.bairro, endereco.cidade, endereco.uf, endereco.cep, endereco.numero, endereco.logradouro, cliente.id]
            );

            await conn.commit();

            return { id: cliente.id };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }

};

export default clienteRepository;

