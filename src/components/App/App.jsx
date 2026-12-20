import { useState, useEffect } from 'react';
import style from './App.module.css';
import Game from '../Game/Game';
import StartMenu from '../StartMenu/StartMenu';
import { useStopwatch } from 'react-timer-hook';
function App() {
	const [maps, setMaps] = useState([]);
	// mapSelection is the map selected in the start menu, gameMap is the data of the map used in the game.
	const [mapSelection, setMapSelection] = useState(null);
	const [gameMap, setGameMap] = useState(null);
	const [showStartMenu, setShowStartMenu] = useState(true);
	const [showGame, setShowGame] = useState(false);
	const stopWatch = useStopwatch({});
	useEffect(() => {
		const fetchData = async () => {
			const url = import.meta.env.VITE_API_URL;
			const response = await fetch(url);
			const json = await response.json();
			setMaps(json);
			setMapSelection(json[0]);
		};
		fetchData();
	}, []);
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
						setGameMap={setGameMap}
						stopWatch={stopWatch}
					/>
				)}
				{showGame && (
					<Game gameMap={gameMap} stopWatch={stopWatch} setShowStartMenu={setShowStartMenu} setShowGame={setShowGame} />
				)}
			</div>
		</>
	);
}

export default App;
