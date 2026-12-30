import { useState } from 'react';

import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import DarkModeIcon from '@mui/icons-material/DarkMode';

import useTheme from '../theme';
import '../index.css';

function Header() {
	const [themeHovered, setThemeHovered] = useState(false);
	const { theme, setTheme } = useTheme();

  return (
    <div className="w-full text-center justify-center flex header">
      <div className="flex-row flex text-center justify-between w-full max-w-(--max-hero-width) items-center">
        <h1>d3m0n</h1>

        <div
          className="theme-icon cursor-pointer"
          onMouseEnter={() => setThemeHovered(true)}
					onMouseLeave={() => setThemeHovered(false)}
          onClick={() => setTheme((theme === "light") ? "dark" : "light" )}
				>
					<>
						<WbSunnyOutlinedIcon className={((theme === "light") || themeHovered) ? 'icon-hidden' : 'icon-visible'} />
						<WbSunnyIcon className={((theme === "dark") && themeHovered) ? 'icon-visible' : 'icon-hidden'} />
					</>
					<>
						<DarkModeOutlinedIcon className={((theme === "dark") || themeHovered) ? 'icon-hidden' : 'icon-visible'} />
						<DarkModeIcon className={((theme === "light") && themeHovered) ? 'icon-visible' : 'icon-hidden'} />
					</>
        </div>
      </div>
    </div>
  );
}

export default Header;
