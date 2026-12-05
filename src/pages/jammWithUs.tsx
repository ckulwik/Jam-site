import LinkBubble from "../components/linkBubble";
import "./links.css"

const jammWithUs = () => {
    return (
        <>
            <h2 className="title">Jamm with us!</h2>
            <div className="links-container">
                <LinkBubble title="Triple Berry French Toast Jamm Playlist" link="https://open.spotify.com/playlist/6Kr6NM3KtNEr1g4Fl31T0c?si=81f4622669924e69" />
                <LinkBubble title="Strawberry Margarita Jamm Playlist" link="https://open.spotify.com/playlist/3Ytu7pydfkKIuX6BayxIG9?si=c2552dbff22547b7" />
                <LinkBubble title="Blueberry Lemon Lavender Jamm Playlist" link="https://open.spotify.com/playlist/3ggwWW6eZoYU98dLycikds?si=969355b48d8643e9" />
            </div>
        </>
    )
}

export default jammWithUs;