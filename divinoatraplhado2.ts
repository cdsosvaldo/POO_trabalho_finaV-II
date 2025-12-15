import { Personagem } from "./Personagem";
import { Batalha } from "./Batalha"; // Importe Batalha para acessar e ressuscitar

export class DivinoAtrapalhado extends Personagem {
    private _batalha: Batalha;

    constructor(id: number, nome: string, ataque: number, defesa: number, batalha: Batalha) {
        // Defesa alta é recomendada, mas depende da sua regra
        super(id, nome, ataque, defesa); 
        this._batalha = batalha;
    }

    
    receberDano(dano: number): void {
        if (this.estaVivo()) {
            // 1. Recebe o dano normalmente (Imune ao Letal é gerenciado na lógica de vida/dano)
            super.receberDano(dano);

            // 2. Tenta ressuscitar
            if (this.estaVivo()) {
                const mortos = this._batalha.personagens.filter(p => !p.estaVivo() && p.id !== this.id);

                if (mortos.length > 0) {
                    const ressuscitado = mortos[Math.floor(Math.random() * mortos.length)];
                    
                    ressuscitado.vida = 1; 
                    
                    console.log(`😇 Divino ${this.nome} ressuscitou ${ressuscitado.nome} (ID: ${ressuscitado.id})!`);
                } else {
                    console.log(`🤔 Divino ${this.nome} tentou ressuscitar, mas não há mortos.`);
                }
            }
        }
    }
}