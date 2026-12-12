export type Operador = '+' | '-' | '*' | '/';

export interface ResultadoParse {
	a: number;
	operador: Operador | null;
	b: number | null;
}

function parseOperacao(expressao: string): ResultadoParse | null {
	const regex =
		/^\s*(-?\d+(?:[.,]\d+)?)(?:\s*([+\-*x/])(?:\s*(-?\d+(?:[.,]\d+)?))?)?\s*$/i;

	const match = expressao.match(regex);

	if (!match) return null;

	const [, numA, operador, numB] = match;

	if (!numA) return null;

	return {
		a: parseFloat(numA.replace(',', '.')),
		operador: operador
			? (operador.toLowerCase().replace('x', '*') as Operador)
			: null,
		b: numB ? parseFloat(numB.replace(',', '.')) : null,
	};
}

export function avaliarQuantidade(expressao: string): number {
	const resultado = parseOperacao(expressao);

	if (!resultado) return 1;

	const { a, operador, b } = resultado;

	const fallback = Math.abs(a) || 1;

	if (!operador || b === null) return fallback;

	let r: number;

	switch (operador) {
		case '+':
			r = a + b;
			break;
		case '-':
			r = a - b;
			break;
		case '*':
			r = a * b;
			break;
		case '/':
			r = a / b;
			break;
	}

	return Number.isFinite(r) && r > 0 ? r : fallback;
}

export const ehValida = (texto: string): boolean =>
	parseOperacao(texto) !== null;
