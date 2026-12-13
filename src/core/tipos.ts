export interface Marca {
	linha: number;
	qtd: number;
	preco: number;
	nome: string;
	selecionado: boolean;
}

export interface Produto {
	linha: number;
	nome: string;
	qtd: number;
	selecionado: boolean;
	marcas: Marca[];
}

export interface IndicadoresMarca {
	precoPorUnidade: number;
	custoTotal: number;
}

export interface MarcaCalculada extends Marca, IndicadoresMarca {}

export interface ResultadoComparacao {
	marcas: MarcaCalculada[];
	menorPrecoPorUnidade: number[];
	menorCustoTotal: number[];
}
