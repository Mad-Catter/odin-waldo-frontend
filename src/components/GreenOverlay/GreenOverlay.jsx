import style from './GreenOverlay.module.css';

export default function GreenOverlay({ target, parent }) {
	function fromNormalized(coords, parent) {
		console.log(coords);
		return {
			x: parent.left + coords.x * parent.width,
			y: parent.top + coords.y * parent.height,
		};
	}
	const topLeft = fromNormalized(target.topLeft, parent);
	const bottomRight = fromNormalized(target.bottomRight, parent);
	const width = bottomRight.x - topLeft.x;
	const height = bottomRight.y - topLeft.y;
	return (
		<div
			className={style.greenOverlay}
			style={{
				height,
				width,
				left: topLeft.x,
				top: topLeft.y,
			}}
		></div>
	);
}
