import style from './GreenOverlay.module.css';

export default function GreenOverlay({ target }) {
	const { topLeft, bottomRight } = target;
	return (
		<div
			className={style.greenOverlay}
			style={{
				left: `${topLeft.x * 100}%`,
				top: `${topLeft.y * 100}%`,
				width: `${(bottomRight.x - topLeft.x) * 100}%`,
				height: `${(bottomRight.y - topLeft.y) * 100}%`,
			}}
		/>
	);
}
