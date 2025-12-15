import { Personagem } from "./personagem.js";
import { Batalha } from "./batalha.js";
import { Acao } from "./acao.js";

// Aneurisma: toda vez que é atacado, todos perdem 50% da energia atual;

export class Aneurisma extends Personagem {
    private _batalha: Batalha;

    constructor(id: number, nome: string, ataque: number, batalha: Batalha) {
        super(id, nome, ataque);
        this._batalha = batalha;
    }

    atacar(alvo: Personagem): Acao {
        if(!this.estaVivo()) throw new Error("O aneurisma está louco, não pode atacar.")
        let danoFinal = this._ataque;
        this._danoCausadoTotal += danoFinal;
        alvo.receberDano(danoFinal);
        return new Acao(0, this, alvo, "Loucura do aneurisma", danoFinal);
    }

    receberDano(valor: number): void {
        if (this.estaVivo()) {
            super.receberDano(valor);

            if (this.estaVivo()) {
                console.log(` Aneurisma de ${this.nome} foi ativado! Dano colateral em massa.`);
                
                this._batalha.personagens.forEach(p => {
                    if (p.id !== this.id && p.estaVivo()) {
                        const danoColateral = Math.floor(p.vida * 0.5); 
                        console.log(`   [Atingido]: ${p.nome} perdeu ${danoColateral} de vida.`);
                        let vidavolatil = p.vida;
                        vidavolatil -= danoColateral; 
                    }});
            }
        }
    }
}