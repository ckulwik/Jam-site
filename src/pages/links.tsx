import LinkBubble from "../components/linkBubble";
import "./links.css"

const links = () => {
    return (
        <>
            <h2 className="title">Links</h2>
            <div className="links-container">
                <LinkBubble title="Instagram" link="https://www.instagram.com/bugandbeejammco" />
                <LinkBubble title="Website" link="/" />
                <LinkBubble title="Jamm with us on Spotify! 🍓🎵" link="/jammwithus" />
            </div>
        </>
    )
}

export default links; 