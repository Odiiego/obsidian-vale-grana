import { arredondar } from './numeros';
import type { IndicadoresMarca, Marca } from './tipos';

export function calcularIndicadores(
	produtoQtd: number,
	marca: Marca,
): IndicadoresMarca {
	const precoPorUnidade = arredondar(marca.preco / marca.qtd, 10);

	const embalagens = Math.ceil(arredondar(produtoQtd / marca.qtd, 10));

	const custoTotal = arredondar(embalagens * marca.preco, 2);

	return {
		precoPorUnidade,
		custoTotal,
	};
}
