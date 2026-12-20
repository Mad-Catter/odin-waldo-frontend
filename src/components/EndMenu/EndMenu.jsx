import style from './EndMenu.module.css';
import { useState } from 'react';

export default function EndMenu({
	stopWatch,
	setShowStartMenu,
	setShowGame,
	scoreboard,
	setScoreboard,
	highScore,
	setHighScore,
	gameMap,
}) {
	stopWatch.pause();

	function backToStart() {
		setShowGame(false);
		setShowStartMenu(true);
		stopWatch.reset();
	}
	const [name, setName] = useState('');
	async function submitHighScore(e) {
		e.preventDefault();
		const url = import.meta.env.VITE_API_URL + '/time/' + gameMap.id;
		const token = localStorage.getItem('token');
		const response = await fetch(url, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${token}`,
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				name: name,
			}),
		});
		const json = await response.json();
		setHighScore(false);
		setScoreboard(json.times);
	}
	return (
		<div className={style.menu}>
			<h1>You Won!</h1>
			<div className={style.scoreboard}>
				<p className={style.scoreboardTitle}>Highscores:</p>
				{scoreboard.length === 0 ? (
					<h2>You're the first!</h2>
				) : (
					scoreboard.map((score) => {
						return (
							<div className={style.score}>
								<p>{score.name}</p>
								<p>
									{Math.floor(score.time / 60000) !== 0 ? Math.floor(score.time / 60000) + 'm ' : ''}{' '}
									{Math.floor((score.time % 60000) / 1000) + 's'}{' '}
								</p>
							</div>
						);
					})
				)}
			</div>
			<p>
				Your final time was: {stopWatch.minutes !== 0 && stopWatch.minutes + ' minutes and'} {stopWatch.seconds}{' '}
				seconds!
			</p>
			{highScore && (
				<form onSubmit={submitHighScore}>
					<label for="name">Submit your name to add your score to the board!</label>
					<div className={style.inputNButton}>
						<input
							type="text"
							name="name"
							id="name"
							min="1"
							max="15"
							value={name}
							onChange={(e) => setName(e.target.value)}
							required
						/>
						<button type="submit">Submit</button>
					</div>
				</form>
			)}
			<button type="button" onClick={backToStart} className={style.returnButton}>
				Back to start
			</button>
		</div>
	);
}
