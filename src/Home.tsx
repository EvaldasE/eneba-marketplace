import { useState, useEffect } from 'react'

type Game = {
    id: number
    name: string
    platform: string
    region: string
    price: number
    image: string
}

type HomeData = {
    banner: {
        title: string
        subtitle: string
        button_text: string
    }
    bestSellers: Game[]
    deals: Game[]
}

function Home() {
    const [data, setData] = useState<HomeData | null>(null)
    const [error, setError] = useState('')

    useEffect(() => {
        fetch('http://localhost:8000/home.php')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to load homepage')
                }
                return response.json()
            })
            .then(setData)
            .catch(() => setError('Could not load homepage'))
    }, [])

    if (error) return <p>{error}</p>
    if (!data) return <p>Loading homepage...</p>

    function renderGames(games: Game[]) {
        return (
            <div className="game-grid">
                {games.map((game) => (
                    <a
                        className="home-game"
                        href={`/product/${game.id}`}
                        key={game.id}
                    >
                        <img
                            className="game-cover"
                            src={game.image}
                            alt={game.name}
                            loading="lazy"
                        />
                        <h3>{game.name}</h3>
                        <p>{game.platform} · {game.region}</p>
                        <strong>{Number(game.price).toFixed(2)} €</strong>
                    </a>
                ))}
            </div>
        )
    }

    return (
        <div className="homepage">
            <section className="hero-banner">
                <h1>{data.banner.title}</h1>
                <p>{data.banner.subtitle}</p>
                <a href="#catalog">
                    {data.banner.button_text}
                </a>
            </section>

            <section>
                <h2>Best sellers</h2>
                {renderGames(data.bestSellers)}
            </section>

            <section>
                <h2>Best deals</h2>
                {renderGames(data.deals)}
            </section>
        </div>
    )
}

export default Home