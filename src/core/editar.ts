import type { Produto } from './tipos';

function trocarCheckbox(linhas: string[], i: number, marcado: boolean): void {
	const atual = linhas[i];
	if (atual === undefined) return;
	linhas[i] = atual.replace(/\[( |x|X)\]/, marcado ? '[x]' : '[ ]');
}

export function alternarProduto(
	conteudo: string,
	produto: Produto,
	marcado: boolean,
): string {
	const linhas = conteudo.split('\n');
	trocarCheckbox(linhas, produto.linha, marcado);
	return linhas.join('\n');
}

export function escolherMarca(
	conteudo: string,
	produto: Produto,
	linhaEscolhida: number | null,
): string {
	const linhas = conteudo.split('\n');
	for (const marca of produto.marcas) {
		trocarCheckbox(linhas, marca.linha, marca.linha === linhaEscolhida);
	}
	return linhas.join('\n');
}
