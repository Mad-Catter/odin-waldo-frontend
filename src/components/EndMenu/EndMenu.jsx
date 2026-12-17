import style from './EndMenu.module.css';

export default function EndMenu({ stopWatch, setShowStartMenu, setShowGame }) {
	stopWatch.pause();

	function backToStart() {
		setShowGame(false);
		setShowStartMenu(true);
		stopWatch.reset();
	}
	return (
		<div className={style.menu}>
			<h1>You Won!</h1>
			<p>
				Your final time was: {stopWatch.minutes !== 0 && stopWatch.minutes + ' minutes and'} {stopWatch.seconds}{' '}
				seconds!
			</p>
			<button type="button" onClick={backToStart} className={style.returnButton}>
				Back to start
			</button>
		</div>
	);
}
