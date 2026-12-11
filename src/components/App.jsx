import { useState } from 'react';
import style from './App.module.css';
import { startingTargetState, image } from '../maps/worldwide-hike';
import GreenOverlay from './GreenOverlay/GreenOverlay';
import TargetSelector from './TargetSelector/TargetSelector';
function App() {
	const [targets, setTargets] = useState(startingTargetState);
	const [clickInfo, setClickInfo] = useState(null);

	return (
		<>
			<div
				className={style.container}
				onClick={(e) => {
					console.log(e);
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
					<TargetSelector targets={targets} setTargets={setTargets} clickInfo={clickInfo} setClickInfo={setClickInfo} />
				)}
				{targets.map((target) => {
					return target.found && <GreenOverlay target={target} key={target.name} />;
				})}
			</div>
		</>
	);
}

export default App;
