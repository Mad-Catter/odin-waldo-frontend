import { useState } from 'react';
import GreenOverlay from '../GreenOverlay/GreenOverlay';
import TargetSelector from '../TargetSelector/TargetSelector';
import Banner from '../Banner/Banner';
import style from './Game.module.css';
import EndMenu from '../EndMenu/EndMenu';
export default function Game({ mapSelection, stopWatch, setShowStartMenu, setShowGame }) {
	const [targets, setTargets] = useState(mapSelection.startingTargetState);
	const [clickInfo, setClickInfo] = useState(null);
	// We start with an id of 0 to give the banner a key to be incremented later.
	// Without a new key each time, the fadeout effect on the banner can have issues spilling over to other banner messages when the original message is dismissed by click.
	const [bannerStatus, setBannerStatus] = useState({ id: 0 });
	const allFound = targets.every((target) => target.found);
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
				<img src={mapSelection.img} alt="" />
				<div className={style.stopWatchContainer}>
					{stopWatch.minutes !== 0 && <span>{stopWatch.minutes}:</span>}
					<span>
						{stopWatch.seconds < 10 && '0'}
						{stopWatch.seconds}
					</span>
				</div>
				{clickInfo && !allFound && (
					<TargetSelector
						targets={targets}
						setTargets={setTargets}
						clickInfo={clickInfo}
						setClickInfo={setClickInfo}
						bannerStatus={bannerStatus}
						setBannerStatus={setBannerStatus}
					/>
				)}
				{targets.map((target) => {
					return target.found && <GreenOverlay target={target} key={target.name} />;
				})}
				{bannerStatus.id !== 0 && (
					<Banner bannerStatus={bannerStatus} setBannerStatus={setBannerStatus} key={'banner' + bannerStatus.id} />
				)}
				{allFound && <EndMenu stopWatch={stopWatch} setShowStartMenu={setShowStartMenu} setShowGame={setShowGame} />}
			</div>
		</>
	);
}
