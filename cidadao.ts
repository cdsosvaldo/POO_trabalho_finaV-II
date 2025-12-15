import { Acao } from "./acao.js";
import { Personagem } from "./personagem.js";

// Cidadao: ataque é sempre 0 e no primeiro dano morre;

export class Cidadao extends Personagem {

    constructor(id: number, nome: string, ataque: number) {
        super(id, nome, 0); 
    }

    atacar(alvo: Personagem): Acao {
        console.log(`>>> O Cidadão ${this.nome} não sabe atacar.`);
        this._danoCausadoTotal += this._ataque;
        alvo.receberDano(this._ataque);
        return new Acao(0, this, alvo, "Chute do Cidadão", this._ataque);
        }

    receberDano(valor:number): void {
        if (this.estaVivo()) {
            console.log(`[Cidadão]: ${this._nome} é muito frágil.`);
            this._vida = 0;
            const danoReal = valor;
            super.receberDano(danoReal);
            if (this._vida <= 0) {
                console.log(` ${this.nome} (Cidadão) foi nocauteado no primeiro ataque!`);
            }
        }
    }
}