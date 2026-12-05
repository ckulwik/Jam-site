import { SocialSites } from "../consts";

import IconButton from '@mui/material/IconButton';
import Instagram from '@mui/icons-material/Instagram';
import Facebook from '@mui/icons-material/Facebook';

const socialButton = ({ site }: { site: SocialSites }) => {

  const getIcon = () => {
    switch (site) {
      case SocialSites.INSTAGRAM:
        return <Instagram fontSize="large" />;
      case SocialSites.FACEBOOK:
        return <Facebook fontSize="large" />;
      default:
        return null;
    }
  }

  const getLink = () => {
    switch (site) {
      case SocialSites.INSTAGRAM:
        return "https://www.instagram.com/bugandbeejammco";
      case SocialSites.FACEBOOK:
        return "";
      default:
        return "#";
    }
  }

  return (
    <IconButton aria-label={site} size="large" onClick={() => window.open(getLink(), "_blank")}>
      {getIcon()}
    </IconButton>
  )
};

export default socialButton;