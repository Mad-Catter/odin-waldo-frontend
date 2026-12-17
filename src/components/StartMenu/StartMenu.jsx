import style from './StartMenu.module.css';
export default function StartMenu({ maps, mapSelection, setMapSelection, setShowStartMenu, setShowGame }) {
	return (
		<div className={style.menu}>
			<h1>Choose your map:</h1>
			<div className={style.mapGrid}>
				{maps.map((map) => {
					return (
						<div
							className={`${style.map} ${map.id === mapSelection.id ? style.selected : ''}`}
							onClick={() => {
								setMapSelection(map);
							}}
						>
							<img src={map.img} alt={map.name} key={'map' + map.id} />
							<p>{map.name}</p>
						</div>
					);
				})}
			</div>
			<button
				type="button"
				onClick={() => {
					setShowStartMenu(false);
					setShowGame(true);
				}}
				className={style.startButton}
			>
				Start
			</button>
		</div>
	);
}
