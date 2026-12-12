import { useState } from 'react';
import style from './App.module.css';
import { startingTargetState, image } from '../../maps/worldwide-hike';
import GreenOverlay from '../GreenOverlay/GreenOverlay';
import TargetSelector from '../TargetSelector/TargetSelector';
import Banner from '../Banner/Banner';
function App() {
	const [targets, setTargets] = useState(startingTargetState);
	const [clickInfo, setClickInfo] = useState(null);
	const [bannerStatus, setBannerStatus] = useState(null);

	return (
		<>
			<div className={style.containerWrapper}>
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
					<img src={image} alt="" />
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
			</div>
		</>
	);
}

export default App;
