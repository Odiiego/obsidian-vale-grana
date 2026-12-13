import { calcularIndicadores } from './calcular.ts';
import type { Produto, ResultadoComparacao } from './tipos.ts';

export function comparar(produto: Produto): ResultadoComparacao {
	if (produto.marcas.length === 0) {
		return {
			marcas: [],
			menorPrecoPorUnidade: [],
			menorCustoTotal: [],
		};
	}

	const marcasIndicadores = produto.marcas.map((marca) => ({
		...marca,
		...calcularIndicadores(produto.qtd, marca),
	}));

	const menorPrecoPorUnidade = Math.min(
		...marcasIndicadores.map((m) => m.precoPorUnidade),
	);

	const menorCustoTotal = Math.min(
		...marcasIndicadores.map((m) => m.custoTotal),
	);

	return {
		marcas: marcasIndicadores,
		menorPrecoPorUnidade: marcasIndicadores
			.filter((m) => m.precoPorUnidade === menorPrecoPorUnidade)
			.map((m) => m.linha),
		menorCustoTotal: marcasIndicadores
			.filter((m) => m.custoTotal === menorCustoTotal)
			.map((m) => m.linha),
	};
}
