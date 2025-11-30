import Acomodacao from "../modelos/acomodacao";
import Cliente from "../modelos/cliente";
import Hospedagem from "../modelos/hospedagem";

export default class Armazem {
    private static instanciaUnica: Armazem = new Armazem()
    private clientes: Cliente[] = []
    private acomodacoes: Acomodacao[] = []
    private hospedagens: Hospedagem[] = []
    private constructor() { }
    public static get InstanciaUnica() {
        return this.instanciaUnica
    }
    public get Clientes() {
        return this.clientes
    }
    public get Acomodacoes(){
        return this.acomodacoes
    }
    public get Hospedagens(){
        return this.hospedagens
    }

    public registrarHospedagem(hospedagem: Hospedagem): void {
        this.hospedagens.push(hospedagem)
    }

    public obterHospedasAtivas(): Hospedagem[] {
        return this.hospedagens.filter(h => h.Ativa)
    }

    public obterHospedagensPorCliente(cliente: Cliente): Hospedagem[] {
        return this.hospedagens.filter(h => h.Cliente === cliente)
    }

    public finalizarHospedagem(hospedagem: Hospedagem, dataSaida: Date): void {
        hospedagem.finalizarHospedagem(dataSaida)
    }

}