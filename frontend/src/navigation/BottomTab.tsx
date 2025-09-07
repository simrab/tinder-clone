import FavoriteIcon from '@mui/icons-material/Favorite';
import SwipeIcon from '@mui/icons-material/Swipe';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { useLocation } from 'react-router-dom';
type BottomTabProps = {
  navigateTo: (string: string) => void;
};
export default function BottomTab({ navigateTo }: BottomTabProps) {
  const location = useLocation();
  return (
    <BottomNavigation
      showLabels
      onChange={(_event, newValue) => {
        navigateTo(newValue);
      }}
    >
      <BottomNavigationAction
        label="Swipe"
        icon={<SwipeIcon />}
        value={'/'}
        disabled={location.pathname === '/'}
        aria-disabled={location.pathname === '/'}
      />
      <BottomNavigationAction
        label="Matches"
        disabled={location.pathname === '/matches'}
        aria-disabled={location.pathname === '/matches'}
        icon={<FavoriteIcon />}
        value={'matches'}
      />
    </BottomNavigation>
  );
}
