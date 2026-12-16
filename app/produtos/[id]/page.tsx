'use client'

import { Suspense } from 'react'
import useSWR from 'swr'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Product } from '@/models/interfaces'
import ProdutoDetalhe from '@/components/ProdutoDetalhe'

const fetcher = (url: string) => fetch(url).then(res => res.json())

function ConteudoProduto() {
    const params = useParams<{ id: string }>()
    const id = params.id

    const { data, error, isLoading } = useSWR<Product>(
        id ? `https://deisishop.pw.deisi.ulusofona.pt/products/${id}` : null,
        fetcher
    )

    if (isLoading) return <p>A carregar produto...</p>

    if (error) return <p>Erro ao carregar produto</p>

    if (!data) return <p>Produto não encontrado</p>

    return (
        <section>
            <h1 className="text-2xl font-bold">
                Detalhes do produto
            </h1>

            <ProdutoDetalhe produto={data} />

            <Link
                href="/"
                className="bg-blue-500 text-white p-2 rounded-lg"
            >
                Voltar aos produtos
            </Link>
        </section>
    )
}

export default function PaginaProduto() {
    return (
        <Suspense fallback={<p>A carregar produto...</p>}>
            <ConteudoProduto />
        </Suspense>
    )
}