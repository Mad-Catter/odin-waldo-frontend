import { useState, useRef } from 'react';
import image from '../assets/limited-edit.jpg';
import './App.css';
import GreenOverlay from './GreenOverlay/GreenOverlay';

function App() {
	const [count, setCount] = useState(0);
	const ref = useRef(null);
	const waldo = {
		topLeft: {
			x: 0.4185946872322194,
			y: 0.7311500380807312,
		},
		bottomRight: {
			x: 0.4524421593830334,
			y: 0.7943640517897944,
		},
		name: 'waldo',
	};
	const wanda = {
		topLeft: {
			x: 0.4290916880891174,
			y: 0.5868240670220868,
		},
		bottomRight: {
			x: 0.44794344473007713,
			y: 0.6332825590251333,
		},
		name: 'wanda',
	};
	const odlaw = {
		topLeft: {
			x: 0.5764781491002571,
			y: 0.9421172886519421,
		},
		bottomRight: {
			x: 0.5966152527849186,
			y: 0.9801980198019802,
		},
		name: 'odlaw',
	};
	const wizard = {
		topLeft: {
			x: 0.6446015424164524,
			y: 0.7524752475247525,
		},
		bottomRight: {
			x: 0.6763067694944301,
			y: 0.7951256664127951,
		},
		name: 'wizard',
	};
	const woof = {
		topLeft: {
			x: 0.568337617823479,
			y: 0.3008377760853008,
		},
		bottomRight: {
			x: 0.581191088260497,
			y: 0.32063975628332064,
		},
		name: 'woof',
	};
	const targets = [waldo, wanda, wizard, odlaw, woof];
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
				ref={ref}
				onClick={(e) => {
					const rect = e.target.getBoundingClientRect();
					// console.log(e);
					console.log(rect);
					const results = {
						x: (e.clientX - rect.left) / rect.width,
						y: (e.clientY - rect.top) / rect.height,
					};
					console.log(results);
					for (const target of targets) {
						const hit = checkResults(results, target);
						if (hit) {
							console.log('You found ' + target.name + '!');
						}
					}
					// console.log(checkResults(results, waldo));
				}}
			>
				<img src={image} alt="" />
				<GreenOverlay
					target={waldo}
					parent={{
						x: 0,
						y: 0,
						width: 2334,
						height: 1313,
						top: 0,
						right: 2334,
						bottom: 1313,
						left: 0,
					}}
				/>
			</div>
		</>
	);
}

export default App;
