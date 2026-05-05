import { Cliente } from "../models/Cliente.js";
import { Telefone } from "../models/Telefone.js";
import { Endereco } from "../models/Endereco.js";
import clienteRepository from "../repositories/clienteRepository.js";
import axios from "axios";

const clienteController = {

    criar: async (req, res) => {
        try {
            const { nome, cpf, telefone, cep, numero, complemento } = req.body;

            if (!/^[0-9]{8}$/.test(cep)) {
                return res.status(400).json({ message: 'CEP inválido' });
            }

            const resp = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

            if (resp.data.erro) {
                return res.status(400).json({ message: 'CEP não encontrado' });
            }

            const { bairro, localidade, uf, logradouro } = resp.data;

            const cliente = Cliente.criar({ nome, cpf });

            const telefoneObj = Telefone.criar({ telefone });

            const enderecoObj = Endereco.criar({
                cep,
                bairro,
                cidade: localidade,
                uf,
                numero,
                logradouro,
                complemento
            });
            const result = await clienteRepository.criar(
                cliente,
                telefoneObj,
                enderecoObj
            );

            res.status(201).json({
                message: "Cliente cadastrado com sucesso",
                result
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro ao cadastrar cliente',
                errorMessage: error.message
            });
        }
    },

    listar: async (req, res) => {
        try {
            const result = await clienteRepository.selecionar();
            res.status(200).json({ result });

        } catch (error) {
            res.status(500).json({
                message: 'Erro ao listar clientes',
                errorMessage: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = req.params.id;

            const result = await clienteRepository.deletar(id);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Cliente não encontrado"
                });
            }

            res.status(200).json({
                message: "Cliente removido com sucesso"
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao deletar cliente",
                errorMessage: error.message
            });
        }
    },

    editar: async (req, res) => {
        try {
            const id = req.params.id;

            const { nome, cpf, telefone, cep, numero, complemento } = req.body;

            if (!/^[0-9]{8}$/.test(cep)) {
                return res.status(400).json({ message: 'CEP inválido' });
            }

            const resp = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

            if (resp.data.erro) {
                return res.status(400).json({ message: 'CEP não encontrado' });
            }

            const { bairro, localidade, uf, logradouro } = resp.data;

            const cliente = Cliente.alterar({ nome, cpf }, id);

            const telefoneObj = Telefone.criar({ telefone });

            const enderecoObj = Endereco.criar({
                cep,
                bairro,
                cidade: localidade,
                uf,
                numero,
                logradouro,
                complemento
            });

            const result = await clienteRepository.editar(
                cliente,
                telefoneObj,
                enderecoObj
            );

            res.status(200).json({
                message: "Cliente atualizado com sucesso",
                result
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: "Erro ao atualizar cliente",
                errorMessage: error.message
            });
        }
    }
};

export default clienteController;
