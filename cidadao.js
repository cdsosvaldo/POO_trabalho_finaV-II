"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cidadao = void 0;
var acao_js_1 = require("./acao.js");
var personagem_js_1 = require("./personagem.js");
var Cidadao = /** @class */ (function (_super) {
    __extends(Cidadao, _super);
    function Cidadao(id, nome, ataque) {
        return _super.call(this, id, nome, 0) || this;
    }
    Cidadao.prototype.atacar = function (alvo) {
        console.log(">>> O Cidad\u00E3o ".concat(this.nome, " n\u00E3o sabe atacar."));
        this._danoCausadoTotal += this._ataque;
        alvo.receberDano(this._ataque);
        return new acao_js_1.Acao(0, this, alvo, "Chute do Cidadão", this._ataque);
    };
    Cidadao.prototype.receberDano = function (valor) {
        if (this.estaVivo()) {
            console.log("[Cidad\u00E3o]: ".concat(this._nome, " \u00E9 muito fr\u00E1gil."));
            this._vida = 0;
            var danoReal = valor;
            _super.prototype.receberDano.call(this, danoReal);
            if (this._vida <= 0) {
                console.log(" ".concat(this.nome, " (Cidad\u00E3o) foi nocauteado no primeiro ataque!"));
            }
        }
    };
    return Cidadao;
}(personagem_js_1.Personagem));
exports.Cidadao = Cidadao;
