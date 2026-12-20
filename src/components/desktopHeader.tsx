import './desktopHeader.css'
import {
    Button, /*IconButton, Badge, badgeClasses, styled*/
} from "@mui/material"
import { Pages } from "../consts"

const DesktopHeader = ({ setCurrentPage }: { setCurrentPage: (page: Pages) => void }) => {
    return (
        <div className="fixed-to-top">
            <header className="header-container">
                <div className="small-logo">
                    <h1>Bug & Bee Jamm Co.</h1>
                </div>

                <div className="buttons">
                    {/* <Button variant="text" size="large" onClick={() => setCurrentPage(Pages.SHOP)}>
                        Shop
                    </Button> */}
                    <Button variant="text" size="large" onClick={() => setCurrentPage(Pages.WHERE_WE_SELL)}>
                        {Pages.WHERE_WE_SELL}
                    </Button>
                    <Button variant="text" size="large" onClick={() => setCurrentPage(Pages.WHATS_NEW)}>
                        {Pages.WHATS_NEW}
                    </Button>
                    <Button variant="text" size="large" onClick={() => setCurrentPage(Pages.ABOUT)}>
                        {Pages.ABOUT}
                    </Button>
                    <Button variant="text" size="large" onClick={() => setCurrentPage(Pages.CONTACT_US)}>
                        {Pages.CONTACT_US}
                    </Button>
                    <Button variant="text" size="large" onClick={() => setCurrentPage(Pages.RECIPES)}>
                        {Pages.RECIPES}
                    </Button>
                </div>

                {/* <div className="cart">
                    <IconButton aria-label="shopping-cart" size="large" onClick={toggleDrawer(true)}>
                        <ShoppingCart fontSize="large" />
                        <CartBadge badgeContent={numItemsInCart} color="primary" overlap="circular" />
                    </IconButton>
                </div> */}
                {/* <CartDrawer open={openCartDrawer} onClose={toggleDrawer(false)} cart={cart} /> */}
            </header>
        </div>
    )
}

export default DesktopHeader;