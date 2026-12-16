
import Link from 'next/link'
import { Product } from '@/models/interfaces'

interface Props {
    produto: Product
    onAdd?: (produto: Product) => void
    onRemove?: (produto: Product) => void
    modo?: 'adicionar' | 'remover'
}

export default function ProdutoCard({
    produto,
    onAdd,
    onRemove,
    modo = 'adicionar'
}: Props) {

    return (
        <article className="bg-white text-black p-4 rounded-xl">

            <h2 className="font-bold mb-2">{produto.title}</h2>

            <img
                
    src={`https://deisishop.pw.deisi.ulusofona.pt${produto.image}`}
                alt={produto.title}
                className="w-full h-40 object-contain"
                onError={(e) => {
                    console.error('Erro ao carregar imagem:', produto.image)
                    e.currentTarget.style.display = 'none'
                }}
            />

            <p className="font-bold mt-2">{produto.price} €</p>

            {modo === 'adicionar' ? (
                <>
                    <Link
                        href={`/produtos/${produto.id}`}
                        className="inline-block bg-blue-500 text-white p-2 rounded-lg mt-2 mr-2"
                    >
                        +info
                    </Link>

                    <button
                        onClick={() => onAdd?.(produto)}
                        className="bg-green-600 text-white p-2 rounded-lg mt-2"
                    >
                        Adicionar ao carrinho
                    </button>
                </>
            ) : (
                <button
                    onClick={() => onRemove?.(produto)}
                    className="bg-red-600 text-white p-2 rounded-lg mt-2"
                >
                    Remover
                </button>
            )}

        </article>
    )
}
