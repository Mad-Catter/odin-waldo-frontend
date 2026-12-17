import { useState } from 'react';
import GreenOverlay from '../GreenOverlay/GreenOverlay';
import TargetSelector from '../TargetSelector/TargetSelector';
import Banner from '../Banner/Banner';
import style from './Game.module.css';
import EndMenu from '../EndMenu/EndMenu';
export default function Game({ mapSelection, stopWatch, setShowStartMenu, setShowGame }) {
	const [targets, setTargets] = useState(mapSelection.startingTargetState);
	const [clickInfo, setClickInfo] = useState(null);
	const [bannerStatus, setBannerStatus] = useState(null);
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
						setBannerStatus={setBannerStatus}
					/>
				)}
				{targets.map((target) => {
					return target.found && <GreenOverlay target={target} key={target.name} />;
				})}
				{bannerStatus && <Banner bannerStatus={bannerStatus} setBannerStatus={setBannerStatus} />}
				{allFound && <EndMenu stopWatch={stopWatch} setShowStartMenu={setShowStartMenu} setShowGame={setShowGame} />}
			</div>
		</>
	);
}
