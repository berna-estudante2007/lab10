
'use client'

import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { Product } from '@/models/interfaces'
import ProdutoCard from '@/components/ProdutoCard'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function Produtos() {

    // Obter produtos da API
    const { data, error, isLoading } = useSWR<Product[]>(
        'https://deisishop.pw.deisi.ulusofona.pt/products',
        fetcher
    )

    // Pesquisa
    const [search, setSearch] = useState('')
    const [filteredData, setFilteredData] = useState<Product[]>([])

    // Ordenação
    const [ordenacao, setOrdenacao] = useState('nome-asc')

    // Carrinho
    const [cart, setCart] = useState<Product[]>([])
    const [cartLoaded, setCartLoaded] = useState(false)

    // Compra
    const [estudante, setEstudante] = useState(false)
    const [cupao, setCupao] = useState('')
    const [respostaCompra, setRespostaCompra] = useState<any>(null)
    const [aComprar, setAComprar] = useState(false)

    // Carregar carrinho do localStorage
    useEffect(() => {
        const carrinhoGuardado = localStorage.getItem('cart')

        if (carrinhoGuardado) {
            try {
                setCart(JSON.parse(carrinhoGuardado))
            } catch {
                localStorage.removeItem('cart')
            }
        }

        setCartLoaded(true)
    }, [])

    // Guardar carrinho no localStorage
    useEffect(() => {
        if (cartLoaded) {
            localStorage.setItem('cart', JSON.stringify(cart))
        }
    }, [cart, cartLoaded])

    // Pesquisa e ordenação
    useEffect(() => {

        if (!data) return

        let produtos = data.filter((produto) =>
            produto.title.toLowerCase().includes(search.toLowerCase())
        )

        if (ordenacao === 'nome-asc') {
            produtos.sort((a, b) => a.title.localeCompare(b.title))
        }

        if (ordenacao === 'nome-desc') {
            produtos.sort((a, b) => b.title.localeCompare(a.title))
        }

        if (ordenacao === 'preco-asc') {
            produtos.sort((a, b) => Number(a.price) - Number(b.price))
        }

        if (ordenacao === 'preco-desc') {
            produtos.sort((a, b) => Number(b.price) - Number(a.price))
        }

        setFilteredData(produtos)

    }, [search, data, ordenacao])

    // Adicionar produto ao carrinho
    function adicionarProduto(produto: Product) {

        setCart((cartAtual) => {

            if (cartAtual.some((p) => p.id === produto.id)) {
                return cartAtual
            }

            return [...cartAtual, produto]
        })
    }

    // Remover produto do carrinho
    function removerProduto(produto: Product) {

        setCart((cartAtual) =>
            cartAtual.filter((p) => p.id !== produto.id)
        )
    }

    // Calcular total
    const total = cart.reduce(
        (soma, produto) => soma + Number(produto.price),
        0
    )

    // Comprar
    async function comprar() {

        if (cart.length === 0) {
            alert('O carrinho está vazio!')
            return
        }

        setAComprar(true)
        setRespostaCompra(null)

        try {

            const response = await fetch(
                'https://deisishop.pw.deisi.ulusofona.pt/buy',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        products: cart.map((produto) => produto.id),
                        deisi_student: estudante,
                        coupon: cupao
                    })
                }
            )

            const resultado = await response.json()

            setRespostaCompra(resultado)

            if (response.ok) {
                setCart([])
                localStorage.removeItem('cart')
            }

        } catch (error) {

            setRespostaCompra({
                error: 'Erro ao realizar a compra'
            })

        } finally {
            setAComprar(false)
        }
    }

    // Carregamento
    if (error) return <p>Erro ao carregar produtos</p>

    if (isLoading) return <p>A carregar produtos...</p>

    if (!data) return <p>Não existem produtos</p>

    return (

        <section className="text-white">

            <h2 className="text-2xl font-bold mb-4">
                Produtos
            </h2>

            {/* PESQUISA */}

            <input
                type="text"
                placeholder="Pesquisar produtos..."
                value={search}
                onChange={(evento) => setSearch(evento.target.value)}
                className="bg-white text-black p-2 rounded-lg mb-4"
            />

            {/* ORDENAÇÃO */}

            <div className="mb-6">

                <label className="mr-2">
                    Ordenar por:
                </label>

                <select
                    value={ordenacao}
                    onChange={(evento) => setOrdenacao(evento.target.value)}
                    className="bg-white text-black p-2 rounded-lg"
                >
                    <option value="nome-asc">Nome crescente</option>
                    <option value="nome-desc">Nome decrescente</option>
                    <option value="preco-asc">Preço crescente</option>
                    <option value="preco-desc">Preço decrescente</option>
                </select>

            </div>

            {/* LISTA DE PRODUTOS */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {filteredData.map((produto) => (

                    <ProdutoCard
                        key={produto.id}
                        produto={produto}
                        onAdd={adicionarProduto}
                    />

                ))}

            </div>

            {filteredData.length === 0 && (
                <p>Não foram encontrados produtos.</p>
            )}

            {/* CARRINHO */}

            <hr className="my-8" />

            <h2 className="text-2xl font-bold mb-4">
                Carrinho de compras
            </h2>

            {cart.length === 0 ? (

                <p>O carrinho está vazio.</p>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {cart.map((produto) => (

                        <ProdutoCard
                            key={produto.id}
                            produto={produto}
                            modo="remover"
                            onRemove={removerProduto}
                        />

                    ))}

                </div>

            )}

            {/* TOTAL */}

            <p className="text-xl font-bold mt-6">
                Total: {total.toFixed(2)} €
            </p>

            {/* ESTUDANTE DEISI */}

            <div className="mt-6">

                <label className="flex items-center gap-2">

                    <input
                        type="checkbox"
                        checked={estudante}
                        onChange={(evento) => setEstudante(evento.target.checked)}
                    />

                    Sou estudante DEISI

                </label>

            </div>

            {/* CUPÃO */}

            <div className="mt-4">

                <label className="block mb-2">
                    Cupão de desconto:
                </label>

                <input
                    type="text"
                    value={cupao}
                    onChange={(evento) => setCupao(evento.target.value)}
                    placeholder="Introduzir cupão"
                    className="bg-white text-black p-2 rounded-lg"
                />

            </div>

            {/* COMPRAR */}

            <button
                onClick={comprar}
                disabled={aComprar || cart.length === 0}
                className="bg-green-600 text-white p-3 rounded-lg mt-6 disabled:opacity-50"
            >
                {aComprar ? 'A comprar...' : 'Comprar'}
            </button>

            {/* RESPOSTA DA API */}

           
{respostaCompra && (

    <div className="bg-green-800 text-white p-6 rounded-xl mt-6 border border-green-500">

        <h3 className="text-xl font-bold mb-4">
            Resultado da compra
        </h3>

        {respostaCompra.error ? (

            <p className="text-red-300">
                {respostaCompra.error}
            </p>

        ) : (

            <>
                <p className="text-lg mb-3">
                    {respostaCompra.message}
                </p>

                <div className="bg-green-900 p-4 rounded-lg space-y-2">

                    <p>
                        <strong>Referência:</strong> {respostaCompra.reference}
                    </p>

                    <p>
                        <strong>Total:</strong> {respostaCompra.totalCost} €
                    </p>

                </div>
            </>

        )}

    </div>

)}

        </section>
    )
}
