import style from './StartMenu.module.css';
export default function StartMenu({
	maps,
	mapSelection,
	setMapSelection,
	setGameMap,
	setShowStartMenu,
	setShowGame,
	stopWatch,
}) {
	return (
		<div className={style.menu}>
			<h1>Choose your map:</h1>
			<div className={style.mapGrid}>
				{/* // If maps.length is 0, the map data has yet to be fetched. */}
				{maps.length === 0 ? (
					<h2>Fetching maps... </h2>
				) : (
					maps.map((map) => {
						return (
							<div
								className={`${style.map} ${map.id === mapSelection.id ? style.selected : ''}`}
								onClick={() => {
									setMapSelection(map);
								}}
								key={'map' + map.id}
							>
								<img src={map.image} alt={map.name} />
								<p>{map.name}</p>
							</div>
						);
					})
				)}
			</div>
			<button
				type="button"
				onClick={async () => {
					const url = import.meta.env.VITE_API_URL + '/' + mapSelection.id;
					const response = await fetch(url);
					const json = await response.json();

					localStorage.setItem('token', json.token);
					setGameMap(json.map);

					stopWatch.reset();
					setShowStartMenu(false);
					setShowGame(true);
				}}
				className={style.startButton}
				// If maps.length is 0, the map data has yet to be fetched.
				disabled={maps.length === 0 ? true : false}
			>
				Start
			</button>
		</div>
	);
}
