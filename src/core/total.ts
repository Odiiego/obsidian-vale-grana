import { calcularIndicadores } from './calcular';
import { arredondar } from './numeros';
import type { Produto } from './tipos';

export function totalLista(produtos: Produto[]): number {
	const soma = produtos.reduce((acc, produto) => {
		if (!produto.selecionado) return acc;
		const marca = produto.marcas.find((m) => m.selecionado);
		if (!marca) return acc;
		return acc + calcularIndicadores(produto.qtd, marca).custoTotal;
	}, 0);
	return arredondar(soma, 2);
}
