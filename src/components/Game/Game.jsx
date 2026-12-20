import { useState } from 'react';
import GreenOverlay from '../GreenOverlay/GreenOverlay';
import TargetSelector from '../TargetSelector/TargetSelector';
import Banner from '../Banner/Banner';
import style from './Game.module.css';
import EndMenu from '../EndMenu/EndMenu';
export default function Game({ gameMap, stopWatch, setShowStartMenu, setShowGame }) {
	const [targets, setTargets] = useState(gameMap.targets);
	const [clickInfo, setClickInfo] = useState(null);
	// We start with an id of 0 to give the banner a key to be incremented later.
	// Without a new key each time, the fadeout effect on the banner can have issues spilling over to other banner messages when the original message is dismissed by click.
	const [bannerStatus, setBannerStatus] = useState({ id: 0 });
	const [scoreboard, setScoreboard] = useState(false);
	const [highScore, setHighScore] = useState(false);
	return (
		<>
			<div
				className={style.container}
				onClick={(e) => {
					setClickInfo({
						clientX: e.clientX,
						clientY: e.clientY,
						pageX: e.pageX,
						pageY: e.pageY,
						pageRect: e.currentTarget.getBoundingClientRect(),
					});
				}}
			>
				<img src={gameMap.image} alt={gameMap.name} />
				<div className={style.stopWatchContainer}>
					{stopWatch.minutes !== 0 && <span>{stopWatch.minutes}:</span>}
					<span>
						{stopWatch.seconds < 10 && '0'}
						{stopWatch.seconds}
					</span>
				</div>
				{clickInfo && !scoreboard && (
					<TargetSelector
						targets={targets}
						setTargets={setTargets}
						clickInfo={clickInfo}
						setClickInfo={setClickInfo}
						bannerStatus={bannerStatus}
						setBannerStatus={setBannerStatus}
						setScoreboard={setScoreboard}
						setHighScore={setHighScore}
					/>
				)}
				{targets.map((target) => {
					// A target's topLeft property is only available when the target has been found
					return target.topLeft && <GreenOverlay target={target} key={'overlay' + target.name} />;
				})}
				{bannerStatus.id !== 0 && (
					<Banner bannerStatus={bannerStatus} setBannerStatus={setBannerStatus} key={'banner' + bannerStatus.id} />
				)}
				{scoreboard && (
					<EndMenu
						stopWatch={stopWatch}
						setShowStartMenu={setShowStartMenu}
						setShowGame={setShowGame}
						scoreboard={scoreboard}
						setScoreboard={setScoreboard}
						highScore={highScore}
						setHighScore={setHighScore}
						gameMap={gameMap}
					/>
				)}
			</div>
		</>
	);
}
