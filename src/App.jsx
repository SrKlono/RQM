import React from "react";
import { useEffect } from "react";
import { useDencrypt } from "use-dencrypt-effect";

const App = () => {
	const [quote, setQuote] = useDencrypt({ interval: 5 });
	const [author, setAuthor] = useDencrypt({ interval: 40 });

	const getQuote = () => {
		fetch("https://quotes.domiadi.com/api")
			.then((response) => response.json())
			.then((data) => {
				console.log(data);
				setQuote(data["quote"]);
				setAuthor(data["from"]);
			})
			.catch((err) => {
				console.log(err.message);
			});
	};

	useEffect(getQuote, []);

	return (
		<div className="min-h-screen bg-base-300 flex justify-center items-center ">
			<div
				id="quote-box"
				className="bg-base-100 rounded-sm p-12 flex flex-col justify-between gap-4 min-h-72 max-w-lg dark-border border mx-12"
			>
				<div className="flex flex-col gap-4">
					<h2 id="text" className="text-2xl font-light text-center">
						{quote}
					</h2>
					<p id="author" className="self-end font-light text-base-content/60">
						- {author}
					</p>
				</div>
				<div className="flex justify-between">
					<div>
						<a
							id="tweet-quote"
							href={encodeURI(
								`https://twitter.com/intent/tweet?hashtags=quotes&text=${encodeURIComponent(
									quote
								)}%20-%20${encodeURIComponent(author)}`
							)}
							className="btn btn-light mr-2 p-2"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width={14}
								height={14}
								viewBox="0 0 24 24"
								className="fill-base-content size-6"
							>
								<path
									fill="currentColor"
									d="M23.643 4.937c-.835.37-1.732.62-2.675.733a4.67 4.67 0 0 0 2.048-2.578a9.3 9.3 0 0 1-2.958 1.13a4.66 4.66 0 0 0-7.938 4.25a13.23 13.23 0 0 1-9.602-4.868c-.4.69-.63 1.49-.63 2.342A4.66 4.66 0 0 0 3.96 9.824a4.65 4.65 0 0 1-2.11-.583v.06a4.66 4.66 0 0 0 3.737 4.568a4.7 4.7 0 0 1-2.104.08a4.66 4.66 0 0 0 4.352 3.234a9.35 9.35 0 0 1-5.786 1.995a10 10 0 0 1-1.112-.065a13.2 13.2 0 0 0 7.14 2.093c8.57 0 13.255-7.098 13.255-13.254q0-.301-.014-.602a9.5 9.5 0 0 0 2.323-2.41z"
								></path>
							</svg>
						</a>
						<a
							href={encodeURI(
								`https://bsky.app/intent/compose?text=${encodeURIComponent(
									quote
								)}%20-%20${encodeURIComponent(author)}`
							)}
							className="btn btn-light mr-2 p-2"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width={14}
								height={14}
								viewBox="0 0 16 16"
								className="fill-base-content size-6"
							>
								<path
									fill="currentColor"
									d="M3.468 1.948C5.303 3.325 7.276 6.118 8 7.616c.725-1.498 2.698-4.29 4.532-5.668C13.855.955 16 .186 16 2.632c0 .489-.28 4.105-.444 4.692c-.572 2.04-2.653 2.561-4.504 2.246c3.236.551 4.06 2.375 2.281 4.2c-3.376 3.464-4.852-.87-5.23-1.98c-.07-.204-.103-.3-.103-.218c0-.081-.033.014-.102.218c-.379 1.11-1.855 5.444-5.231 1.98c-1.778-1.825-.955-3.65 2.28-4.2c-1.85.315-3.932-.205-4.503-2.246C.28 6.737 0 3.12 0 2.632C0 .186 2.145.955 3.468 1.948"
								></path>
							</svg>
						</a>
					</div>
					<button
						id="new-quote"
						onClick={() => getQuote()}
						className="btn btn-light"
					>
						New Quote
					</button>
				</div>
			</div>
		</div>
	);
};

export default App;
