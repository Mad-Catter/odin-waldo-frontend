import style from './TargetSelector.module.css';
import { useRef, useState, useLayoutEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
export default function TargetSelector({
	targets,
	setTargets,
	clickInfo,
	setClickInfo,
	bannerStatus,
	setBannerStatus,
	setScoreboard,
	setHighScore,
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

	async function checkResults(target) {
		const clickCoords = {
			x: (clickInfo.clientX - clickInfo.pageRect.left) / clickInfo.pageRect.width,
			y: (clickInfo.clientY - clickInfo.pageRect.top) / clickInfo.pageRect.height,
		};
		let status;
		const url = import.meta.env.VITE_API_URL + '/guess';
		const token = localStorage.getItem('token');
		const response = await fetch(url, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				clickCoords: clickCoords,
				targetId: target.id,
			}),
		});
		const json = await response.json();

		if (json.message === 'success' || json.message === 'victory') {
			status = { message: 'You found ' + target.name + '!', found: true, id: bannerStatus.id + 1 };
			localStorage.setItem('token', json.token);
			const decodedToken = jwtDecode(json.token);
			setTargets(decodedToken.targets);
			if (json.message === 'victory') {
				setScoreboard(json.times);
				if (decodedToken.highScore) {
					setHighScore(true);
				}
			}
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
						disabled={target.topLeft}
						onClick={() => checkResults(target)}
						key={'head' + target.name}
					>
						<img src={target.head} alt={target.name} />
						<div className={style.textDiv}>
							<p>{target.name}</p>
						</div>
					</button>
				);
			})}
		</div>
	);
}
