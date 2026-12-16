
import { Product } from '@/models/interfaces'

interface Props {
    produto: Product
}

export default function ProdutoDetalhe({ produto }: Props) {

    return (
        <article className="bg-white text-black m-4 p-6 rounded-xl">

            <h2 className="text-2xl font-bold mb-4">
                {produto.title}
            </h2>

            <img
                src={produto.image}
                alt={produto.title}
                className="w-64 h-64 object-contain mb-4"
            />

            <p className="mb-2">
                <strong>Preço:</strong> {produto.price} €
            </p>

            <p className="mb-2">
                <strong>Descrição:</strong> {produto.description}
            </p>

            <p className="mb-2">
                <strong>Categoria:</strong> {produto.category}
            </p>

            <p className="mb-2">
                <strong>Avaliação:</strong> {produto.rating.rate}
            </p>

            <p>
                <strong>Número de avaliações:</strong> {produto.rating.count}
            </p>

        </article>
    )
}
