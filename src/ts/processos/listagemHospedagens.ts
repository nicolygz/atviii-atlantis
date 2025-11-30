import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"

export default class ListagemHospedagens extends Processo {
    private armazem: Armazem = Armazem.InstanciaUnica

    constructor() {
        super()
        this.execucao = true
    }

    processar(): void {
        console.clear()
        console.log('=== HOSPEDAGENS ATIVAS ===\n')

        const hospedagensAtivas = this.armazem.obterHospedasAtivas()

        if (hospedagensAtivas.length === 0) {
            console.log('Não há hospedagens ativas no momento.')
            return
        }

        hospedagensAtivas.forEach((hospedagem, index) => {
            console.log(`\n${index + 1}. HOSPEDAGEM`)
            console.log(`   Cliente: ${hospedagem.Cliente.Nome}`)
            console.log(`   Acomodação: ${hospedagem.Acomodacao.NomeAcomadacao}`)
            console.log(`   Data de Entrada: ${hospedagem.DataEntrada.toLocaleDateString('pt-BR')}`)
            console.log(`   Status: ${hospedagem.Ativa ? 'ATIVA' : 'FINALIZADA'}`)
        })

        console.log('\n')
    }
}
