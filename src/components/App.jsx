import { useState } from 'react';
import './App.css';
import { startingTargetState, image } from '../maps/worldwide-hike';
import GreenOverlay from './GreenOverlay/GreenOverlay';

function App() {
	const [targets, setTargets] = useState(startingTargetState);

	function checkResults(clickCoords, targetCoords) {
		if (
			clickCoords.x >= targetCoords.topLeft.x &&
			clickCoords.x <= targetCoords.bottomRight.x &&
			clickCoords.y >= targetCoords.topLeft.y &&
			clickCoords.y <= targetCoords.bottomRight.y
		) {
			return true;
		} else {
			return false;
		}
	}

	return (
		<>
			<div
				className="container"
				style={{ position: 'relative' }}
				onClick={(e) => {
					const rect = e.currentTarget.getBoundingClientRect();
					const results = {
						x: (e.clientX - rect.left) / rect.width,
						y: (e.clientY - rect.top) / rect.height,
					};
					for (const target of targets) {
						const found = checkResults(results, target);
						if (found) {
							console.log('You found ' + target.name + '!');
							setTargets(
								targets.map((stateTarget) =>
									stateTarget.name === target.name ? { ...stateTarget, found: true } : stateTarget,
								),
							);
						}
					}
				}}
			>
				<img src={image} alt="" />
				{targets.map((target) => {
					return target.found && <GreenOverlay target={target} key={target.name} />;
				})}
			</div>
		</>
	);
}

export default App;
