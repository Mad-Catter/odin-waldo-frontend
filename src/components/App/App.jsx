import { useState } from 'react';
import style from './App.module.css';
import { map } from '../../maps/worldwide-hike';
import Game from '../Game/Game';
import StartMenu from '../StartMenu/StartMenu';
import { useStopwatch } from 'react-timer-hook';
function App() {
	const maps = [map];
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
