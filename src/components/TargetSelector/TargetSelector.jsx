import style from './TargetSelector.module.css';
import { useRef, useState, useLayoutEffect } from 'react';
export default function TargetSelector({
	targets,
	setTargets,
	clickInfo,
	setClickInfo,
	bannerStatus,
	setBannerStatus,
}) {
	const containerRef = useRef(null);
	const [position, setPosition] = useState({ left: 0, top: 0 });

	// useLayoutEffect is used here so that we can see the size of the container before deciding the offset.
	// if I used hardcoded numbers, long lists or names would have a chance to overflow off the page.
	useLayoutEffect(() => {
		const { width, height } = containerRef.current.getBoundingClientRect();

		const fitsRight = clickInfo.pageX + 15 + width < clickInfo.pageRect.width;
		const left = fitsRight ? clickInfo.pageX + 15 : clickInfo.pageX - 15 - width;

		const fitsAbove = clickInfo.pageY - 15 - height > 0;
		const top = fitsAbove ? clickInfo.pageY - 15 - height : clickInfo.pageY + 15;

		setPosition({ left, top });
	}, [clickInfo]);

	function checkResults(target) {
		const clickCoords = {
			x: (clickInfo.clientX - clickInfo.pageRect.left) / clickInfo.pageRect.width,
			y: (clickInfo.clientY - clickInfo.pageRect.top) / clickInfo.pageRect.height,
		};
		let status;

		if (
			clickCoords.x >= target.topLeft.x &&
			clickCoords.x <= target.bottomRight.x &&
			clickCoords.y >= target.topLeft.y &&
			clickCoords.y <= target.bottomRight.y
		) {
			status = { message: 'You found ' + target.name + '!', found: true, id: bannerStatus.id + 1 };
			setTargets(
				targets.map((stateTarget) =>
					stateTarget.name === target.name ? { ...stateTarget, found: true } : stateTarget,
				),
			);
		} else {
			status = { message: "Sorry that's not " + target.name + '.', found: false, id: bannerStatus.id + 1 };
		}
		setBannerStatus(status);
		setClickInfo(null);
	}
	return (
		// The stopPropagation is to prevent the container from moving upon being clicked itself.
		<div
			ref={containerRef}
			className={style.container}
			style={{ left: position.left + 'px', top: position.top + 'px' }}
			onClick={(e) => e.stopPropagation()}
		>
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
