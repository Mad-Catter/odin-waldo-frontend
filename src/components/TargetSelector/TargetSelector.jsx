import style from './TargetSelector.module.css';
import { useRef, useEffect, useLayoutEffect } from 'react';

export default function TargetSelector({ targets, setTargets, clickInfo, setClickInfo }) {
	// We do not want the target selector to overflow outside of the page.  If the offset would cause it to overflow, we change the position we would give it.
	// These numbers are chosen arbitrarily.  There would be difficulty with particularly long names, so maybe this should be somehow based off of target selectors width and height.
	let left =
		clickInfo.pageX + 145 < clickInfo.pageRect.width ? clickInfo.pageX + 15 + 'px' : clickInfo.pageX - 145 + 'px';
	let top = clickInfo.pageY - 255 > 0 ? clickInfo.pageY - 275 + 'px' : clickInfo.pageY + 15 + 'px';

	function checkResults(target) {
		console.log(clickInfo.pageRect);
		const clickCoords = {
			x: (clickInfo.clientX - clickInfo.pageRect.left) / clickInfo.pageRect.width,
			y: (clickInfo.clientY - clickInfo.pageRect.top) / clickInfo.pageRect.height,
		};
		if (
			clickCoords.x >= target.topLeft.x &&
			clickCoords.x <= target.bottomRight.x &&
			clickCoords.y >= target.topLeft.y &&
			clickCoords.y <= target.bottomRight.y
		) {
			console.log('You found ' + target.name + '!');
			setTargets(
				targets.map((stateTarget) =>
					stateTarget.name === target.name ? { ...stateTarget, found: true } : stateTarget,
				),
			);
		}
		setClickInfo(null);
	}
	return (
		// The stopPropagation is to prevent the container from moving upon being clicked itself.
		<div className={style.container} style={{ left: left, top: top }} onClick={(e) => e.stopPropagation()}>
			{targets.map((target) => {
				return (
					<button
						type="button"
						className={style.row}
						disabled={target.found}
						onClick={() => checkResults(target)}
						key={'head' + target.name}
					>
						<img src={target.head} alt="" />
						<div className={style.textDiv}>
							<p>{target.name}</p>
						</div>
					</button>
				);
			})}
		</div>
	);
}
