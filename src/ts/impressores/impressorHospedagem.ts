import Hospedagem from "../modelos/hospedagem"

export default class ImpressorHospedagem {
    private hospedagem: Hospedagem | null = null

    public imprimir(hospedagem: Hospedagem): string {
        this.hospedagem = hospedagem
        return `
╔════════════════════════════════════════════════╗
║               HOSPEDAGEM                       ║
╚════════════════════════════════════════════════╝
├─ Cliente: ${hospedagem.Cliente.Nome}
├─ Acomodação: ${hospedagem.Acomodacao.NomeAcomadacao}
├─ Camas de Solteiro: ${hospedagem.Acomodacao.CamaSolteiro}
├─ Camas de Casal: ${hospedagem.Acomodacao.CamaCasal}
├─ Suítes: ${hospedagem.Acomodacao.Suite}
├─ Garagens: ${hospedagem.Acomodacao.Garagem}
├─ Climatização: ${hospedagem.Acomodacao.Climatizacao ? 'Sim' : 'Não'}
├─ Data de Entrada: ${hospedagem.DataEntrada.toLocaleDateString('pt-BR')}
├─ Data de Saída: ${hospedagem.DataSaida ? hospedagem.DataSaida.toLocaleDateString('pt-BR') : 'N/A'}
└─ Status: ${hospedagem.Ativa ? '✓ ATIVA' : '✗ FINALIZADA'}
        `
    }

    public imprimirLista(hospedagens: Hospedagem[]): void {
        console.clear()
        console.log('\n╔════════════════════════════════════════════════╗')
        console.log('║          LISTA DE HOSPEDAGENS ATIVAS           ║')
        console.log('╚════════════════════════════════════════════════╝\n')
        
        if (hospedagens.length === 0) {
            console.log('➤ Não há hospedagens registradas.\n')
            return
        }

        hospedagens.forEach((hospedagem, index) => {
            console.log(`${index + 1}. ${hospedagem.Cliente.Nome}`)
            console.log(`   └─ ${hospedagem.Acomodacao.NomeAcomadacao}`)
            console.log(`   └─ Desde: ${hospedagem.DataEntrada.toLocaleDateString('pt-BR')}\n`)
        })
    }
}
