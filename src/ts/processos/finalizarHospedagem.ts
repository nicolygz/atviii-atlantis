import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"

export default class FinalizarHospedagem extends Processo {
    private armazem: Armazem = Armazem.InstanciaUnica

    constructor() {
        super()
        this.execucao = true
    }

    processar(): void {
        console.clear()
        console.log('=== FINALIZAR HOSPEDAGEM ===\n')

        const hospedagensAtivas = this.armazem.obterHospedasAtivas()

        if (hospedagensAtivas.length === 0) {
            console.log('Não há hospedagens ativas para finalizar.')
            return
        }

        console.log('HOSPEDAGENS ATIVAS:\n')
        hospedagensAtivas.forEach((hospedagem, index) => {
            console.log(`${index + 1}. ${hospedagem.Cliente.Nome} - ${hospedagem.Acomodacao.NomeAcomadacao}`)
        })

        let indiceHospedagem = this.entrada.receberNumero('\nSelecione o número da hospedagem a finalizar: ') - 1

        if (indiceHospedagem < 0 || indiceHospedagem >= hospedagensAtivas.length) {
            console.log('Hospedagem inválida!')
            return
        }

        const hospedagem = hospedagensAtivas[indiceHospedagem]
        this.armazem.finalizarHospedagem(hospedagem, new Date())
        console.log('\nHospedagem finalizada com sucesso!')
    }
}
