import { useState } from 'react';
import style from './App.module.css';
import { map } from '../../maps/worldwide-hike';
import Game from '../Game/Game';
import StartMenu from '../StartMenu/StartMenu';
import { useStopwatch } from 'react-timer-hook';
function App() {
	// Change maps to a loader or fetch function of some kind when the backend is up
	const map2 = { ...map, id: 2 };
	const map3 = { ...map, id: 3 };
	const map4 = { ...map, id: 4 };
	const map5 = { ...map, id: 5 };
	const map6 = { ...map, id: 6 };
	const map8 = { ...map, id: 7 };
	const map7 = { ...map, id: 8 };
	const maps = [map, map2, map3, map4, map5, map6, map7, map8];
	const [mapSelection, setMapSelection] = useState(maps[0]);
	const [showStartMenu, setShowStartMenu] = useState(true);
	const [showGame, setShowGame] = useState(false);
	const stopWatch = useStopwatch({});
	return (
		<>
			<div className={style.containerWrapper}>
				{showStartMenu && (
					<StartMenu
						maps={maps}
						mapSelection={mapSelection}
						setMapSelection={setMapSelection}
						setShowStartMenu={setShowStartMenu}
						setShowGame={setShowGame}
						stopWatch={stopWatch}
					/>
				)}
				{showGame && (
					<Game
						mapSelection={mapSelection}
						stopWatch={stopWatch}
						setShowStartMenu={setShowStartMenu}
						setShowGame={setShowGame}
					/>
				)}
			</div>
		</>
	);
}

export default App;
