//configurar conexão com o banco
import { Sequelize } from 'sequelize'

class BancoDados {
    constructor() {
        this.init()
    }

    init() {
        //colocar config do banco
        this.db = new Sequelize({
            database: 'estoque', //nome do banco
            host: 'localhost', //servidor
            username: 'root', //usuario
            password: '',
            dialect: 'mysql' ///tipo do banco
        })
    }
}
export default new BancoDados()