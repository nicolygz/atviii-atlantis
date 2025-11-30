import Acomodacao from "./acomodacao";
import Cliente from "./cliente";

export default class Hospedagem {
    private cliente: Cliente
    private acomodacao: Acomodacao
    private dataEntrada: Date
    private dataSaida: Date | null = null
    private ativa: Boolean = true

    constructor(cliente: Cliente, acomodacao: Acomodacao, dataEntrada: Date) {
        this.cliente = cliente
        this.acomodacao = acomodacao
        this.dataEntrada = dataEntrada
    }

    public get Cliente() { return this.cliente }
    public get Acomodacao() { return this.acomodacao }
    public get DataEntrada() { return this.dataEntrada }
    public get DataSaida(): Date | null { return this.dataSaida }
    public get Ativa() { return this.ativa }

    public set DataSaida(dataSaida: Date) { this.dataSaida = dataSaida }
    public set Ativa(ativa: Boolean) { this.ativa = ativa }

    public finalizarHospedagem(dataSaida: Date): void {
        this.dataSaida = dataSaida
        this.ativa = false
    }
}
