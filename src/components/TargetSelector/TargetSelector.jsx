import style from './TargetSelector.module.css';

export default function TargetSelector({ targets, setTargets, clickInfo, setClickInfo }) {
	const left = clickInfo.pageX + 15 + 'px';
	const top = clickInfo.pageY - 275 + 'px';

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
					<button type="button" className={style.row} disabled={target.found} onClick={() => checkResults(target)}>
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
