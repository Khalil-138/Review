import Produto from "../model/produto.js";
//P maisculo class mexendo no banco p variavel
class ServiceProduto {
    async PegarTodos() {
        return Produto.findAll()
    }

    async PegarUm(id) {
        if (!id) {
            throw new Error('Favor informar o ID')
        }
        //service comunica com model

        const produto = await Produto.findByPk(id)

        if (!produto) {
            throw new Error('Produto não encontrado')
        }

        return produto

    }

    async Criar(nome, disponivel, qtde) {
        await Produto.create({
            nome, disponivel, qtde

        })
    }

    async Alterar(id, nome, disponivel, qtde) {
        //verficar parametros que vieram
        //dentro do id ia a verificação >> || !nome || !qtde || disponivel === undefined
        if (!id) {
            throw new Error("Favor preencher todas as informações.")
        }

        const produtoVelho = await Produto.findByPk(id)
        if (!produtoVelho) {
            throw new Error("Produto não encontrado")
        
        }

        produtoVelho.nome = nome || produtoVelho.nome
        produtoVelho.disponivel = disponivel || produtoVelho.disponivel
        produtoVelho.qtde = qtde || produtoVelho.qtde
        
        produtoVelho.save()
    }

    async Deletar(id) {
        if (!id) {
            throw new Error('Favor informar o ID')
        }
        //service comunica com model

        const produto = await Produto.findByPk(id)

        if (!produto) {
            throw new Error('Produto não encontrado')
        }

        await produto.destroy()
    }
}

export default new ServiceProduto()