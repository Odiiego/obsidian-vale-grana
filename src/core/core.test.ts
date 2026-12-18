import { describe, expect, it } from 'vitest';
import { escolherMarca } from './editar';
import { parseLista } from './parser';
import { totalLista } from './total';
import type { Marca, Produto } from './tipos';

function pegar<T>(valor: T | undefined): T {
	if (valor === undefined) throw new Error('item esperado não existe');
	return valor;
}

const marca = (
	linha: number,
	qtd: number,
	preco: number,
	selecionado = false,
): Marca => ({
	linha,
	qtd,
	preco,
	nome: `M${linha}`,
	selecionado,
});

const produto = (
	qtd: number,
	selecionado: boolean,
	marcas: Marca[],
): Produto => ({
	linha: 0,
	nome: 'p',
	qtd,
	selecionado,
	marcas,
});

describe('totalLista', () => {
	it('soma a marca escolhida de produto marcado', () => {
		expect(totalLista([produto(10, true, [marca(1, 5, 5.5, true)])])).toBe(
			11,
		);
	});
	it('ignora produto desmarcado', () => {
		expect(totalLista([produto(10, false, [marca(1, 5, 5.5, true)])])).toBe(
			0,
		);
	});
	it('ignora produto sem marca escolhida', () => {
		expect(totalLista([produto(10, true, [marca(1, 5, 5.5)])])).toBe(0);
	});
	it('usa a primeira se houver duas marcas escolhidas', () => {
		const p = produto(10, true, [
			marca(1, 5, 5.5, true),
			marca(2, 10, 20, true),
		]);
		expect(totalLista([p])).toBe(11);
	});
	it('lista vazia dá zero', () => {
		expect(totalLista([])).toBe(0);
	});
	it('soma decimais sem erro de ponto flutuante', () => {
		const a = produto(1, true, [marca(1, 1, 0.1, true)]);
		const b = produto(1, true, [marca(2, 1, 0.2, true)]);
		expect(totalLista([a, b])).toBe(0.3);
	});
});

const md = `- [x] 2 Coca-Cola
	- [ ] Coca 0,5L (qtd:: 0.5, preco:: 1,00)
	- [x] Coca 2L (qtd:: 2, preco:: 5.00)
- [ ] 1 Papel higiênico
	- [ ] Marca A (qtd:: 12*20, preco:: 18.90)`;

describe('parseLista', () => {
	it('lê produtos, marcas, expressões e números de linha', () => {
		const produtos = parseLista(md);
		expect(produtos).toHaveLength(2);

		const coca = pegar(produtos[0]);
		const papel = pegar(produtos[1]);

		expect(coca.nome).toBe('Coca-Cola');
		expect(coca.qtd).toBe(2);
		expect(coca.marcas).toHaveLength(2);
		expect(pegar(coca.marcas[0]).preco).toBe(1);
		expect(pegar(coca.marcas[1]).selecionado).toBe(true);

		expect(papel.linha).toBe(3);
		expect(pegar(papel.marcas[0]).qtd).toBe(240);
		expect(pegar(papel.marcas[0]).linha).toBe(4);
	});

	it('ignora o que não reconhece', () => {
		expect(parseLista('texto solto\n- item sem checkbox')).toEqual([]);
	});
});

describe('escolherMarca', () => {
	it('troca a marca escolhida mexendo só nos checkboxes', () => {
		const p = pegar(parseLista(md)[0]);
		const primeira = pegar(p.marcas[0]);

		const novo = escolherMarca(md, p, primeira.linha);
		const relido = pegar(parseLista(novo)[0]);

		expect(relido.marcas.map((m) => m.selecionado)).toEqual([true, false]);
		expect(novo.split('\n')[3]).toBe(md.split('\n')[3]);
	});
});
