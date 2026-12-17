import { useState } from 'react';
import GreenOverlay from '../GreenOverlay/GreenOverlay';
import TargetSelector from '../TargetSelector/TargetSelector';
import Banner from '../Banner/Banner';
import style from './Game.module.css';
export default function Game({ mapSelection }) {
	const [targets, setTargets] = useState(mapSelection.startingTargetState);
	const [clickInfo, setClickInfo] = useState(null);
	const [bannerStatus, setBannerStatus] = useState(null);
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
				{clickInfo && (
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
			</div>
		</>
	);
}
