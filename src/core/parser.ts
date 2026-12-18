import { avaliarQuantidade } from './quantidade';
import type { Marca, Produto } from './tipos';

const LINHA = /^(\s*)- \[( |x|X)\] (.*)$/;
const NOME_E_CAMPOS = /^(.*?)\s*\((.*)\)\s*$/;
const CAMPO = /(\w+)::\s*(.+?)(?=\s*,\s*\w+::|\s*$)/g;
const QTD_INICIAL = /^(\d[\d.,*x/+-]*)\s+(.+)$/i;

function lerCampos(texto: string): Record<string, string> {
	const campos: Record<string, string> = {};
	for (const m of texto.matchAll(CAMPO)) {
		const chave = m[1];
		const valor = m[2];
		if (chave !== undefined && valor !== undefined) {
			campos[chave] = valor.trim();
		}
	}
	return campos;
}

function lerMarca(
	linha: number,
	selecionado: boolean,
	resto: string,
): Marca | null {
	const partes = NOME_E_CAMPOS.exec(resto);
	if (!partes) return null;

	const nome = partes[1] ?? '';
	const campos = lerCampos(partes[2] ?? '');
	if (!campos.qtd || !campos.preco) return null;

	const preco = Number(campos.preco.replace(',', '.'));
	if (!Number.isFinite(preco) || preco < 0) return null;

	return {
		linha,
		nome,
		qtd: avaliarQuantidade(campos.qtd),
		preco,
		selecionado,
	};
}

export function parseLista(conteudo: string): Produto[] {
	const produtos: Produto[] = [];
	let atual: Produto | undefined;
	const linhas = conteudo.split('\n');

	for (let i = 0; i < linhas.length; i++) {
		const texto = (linhas[i] ?? '').replace(/\r$/, '');
		const m = LINHA.exec(texto);
		if (!m) continue;

		const indent = m[1] ?? '';
		const selecionado = (m[2] ?? ' ').toLowerCase() === 'x';
		const resto = m[3] ?? '';

		if (indent.length === 0) {
			const q = QTD_INICIAL.exec(resto);
			const novo: Produto = {
				linha: i,
				nome: q?.[2] ?? resto,
				qtd: q?.[1] ? avaliarQuantidade(q[1]) : 1,
				selecionado,
				marcas: [],
			};
			produtos.push(novo);
			atual = novo;
		} else if (atual) {
			const marca = lerMarca(i, selecionado, resto);
			if (marca) atual.marcas.push(marca);
		}
	}

	return produtos;
}
