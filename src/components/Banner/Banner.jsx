import { useState, useEffect } from 'react';
import style from './Banner.module.css';

export default function Banner({ bannerStatus }) {
	const [fadeOut, setFadeOut] = useState(false);

	useEffect(() => {
		const timer = setTimeout(() => {
			setFadeOut(true);
		}, 5000);
		return () => clearTimeout(timer);
	}, [bannerStatus]);
	return (
		<div
			className={`${style.banner} ${bannerStatus.found ? style.correct : style.incorrect} ${fadeOut ? style.fadeOut : style.fullOpacity}`}
			onClick={(e) => {
				e.stopPropagation();
				setFadeOut(true);
			}}
		>
			<h2>{bannerStatus.message}</h2>
		</div>
	);
}
