import { useState, useEffect } from 'react';
import style from './Banner.module.css';

export default function Banner({ bannerStatus }) {
	const [fadeOut, setFadeOut] = useState(false);
	const [prevStatus, setPrevStatus] = useState(bannerStatus);
	// This resets the fadeOut status each time, so that a new message will cancel any current fading out animation.
	if (bannerStatus !== prevStatus) {
		setPrevStatus(bannerStatus);
		setFadeOut(false);
	}
	// This useEffect adds a fadeOut effect.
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
