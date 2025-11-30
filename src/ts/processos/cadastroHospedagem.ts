import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"
import Hospedagem from "../modelos/hospedagem"

export default class CadastroHospedagem extends Processo {
    private armazem: Armazem = Armazem.InstanciaUnica

    constructor() {
        super()
        this.execucao = true
    }

    processar(): void {
        console.clear()
        console.log('=== CADASTRO DE HOSPEDAGEM ===\n')

        if (this.armazem.Clientes.length === 0) {
            console.log('Não há clientes cadastrados!')
            return
        }

        if (this.armazem.Acomodacoes.length === 0) {
            console.log('Não há acomodações cadastradas!')
            return
        }

        console.log('CLIENTES DISPONÍVEIS:')
        this.armazem.Clientes.forEach((cliente, index) => {
            console.log(`${index + 1}. ${cliente.Nome}`)
        })

        let indiceCliente = this.entrada.receberNumero('Selecione o número do cliente: ') - 1

        if (indiceCliente < 0 || indiceCliente >= this.armazem.Clientes.length) {
            console.log('Cliente inválido!')
            return
        }

        console.log('\nACOMODAÇÕES DISPONÍVEIS:')
        this.armazem.Acomodacoes.forEach((acomodacao, index) => {
            console.log(`${index + 1}. ${acomodacao.NomeAcomadacao}`)
        })

        let indiceAcomodacao = this.entrada.receberNumero('Selecione o número da acomodação: ') - 1

        if (indiceAcomodacao < 0 || indiceAcomodacao >= this.armazem.Acomodacoes.length) {
            console.log('Acomodação inválida!')
            return
        }

        let hospedagem = new Hospedagem(
            this.armazem.Clientes[indiceCliente],
            this.armazem.Acomodacoes[indiceAcomodacao],
            new Date()
        )

        this.armazem.registrarHospedagem(hospedagem)
        console.log('\nHospedagem registrada com sucesso!')
    }
}
