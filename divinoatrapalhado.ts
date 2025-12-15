import { Personagem } from "./personagem.js";
import { Batalha } from "./batalha.js";
import { Acao } from "./acao.js";

export class DivinoAtrapalhado extends Personagem {
    private _batalha: Batalha;

    constructor(id: number, nome: string, ataque: number, batalha: Batalha, vida: number) {
        super(id, nome, ataque); 
        this._batalha = batalha;
        this._vida = vida;
    }

    atacar(alvo: Personagem): Acao {
        if(!this.estaVivo()) throw new Error("O aneurisma está louco, não pode atacar.")
        let danoFinal = this._ataque;
        this._danoCausadoTotal += danoFinal;
        alvo.receberDano(danoFinal);
        return new Acao(0, this, alvo, "Loucura do aneurisma", danoFinal);
    }
    

receberDano(dano: number): void {
    if (this.estaVivo()) {
        super.receberDano(dano);

        if (this.estaVivo()) {
            const mortos = this._batalha.personagens.filter(p => !p.estaVivo() && p.id !== this.id);

            if (mortos.length > 0) {
                const ressuscitado = mortos[Math.floor(Math.random() * mortos.length)];
                
                ressuscitado.vida = 1; 
                
                console.log(` Divino ${this.nome} ressuscitou ${ressuscitado.nome} (ID: ${ressuscitado.id})!`);
            } else {
                console.log(` Divino ${this.nome} tentou ressuscitar, mas não há mortos.`);
            }
        }
    }
}
}