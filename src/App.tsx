import { useState } from 'react';
import reactLogo from './assets/react.svg';
import './App.css';
import { useTauriQuery } from './hooks/useTauriQuery';
import { useTauriMutation } from './hooks/useTauriMutation';

function App() {
	const [name, setName] = useState('');

	// for greet command
	const {
		data: greetData,
		error: greetError,
		loading: greetLoading,
		mutationAsync: greetMutationAsync,
	} = useTauriMutation<string, string>();

	// for test_success_and_error command
	const {
		data: testData,
		error: testError,
		loading: testLoading,
		queryAsync: testQueryAsync,
	} = useTauriQuery<string, string>();

	// for test_refetch command
	const {
		data: refetchData,
		error: refetchError,
		loading: refetchLoading,
		queryAsync: refetchQueryAsync,
		refetch: refetchRefetch,
	} = useTauriQuery<string, string>();

	async function greet() {
		// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
		await greetMutationAsync('greet', { name });
	}

	async function testSuccessAndError() {
		await testQueryAsync('test_success_and_error');
	}

	async function testRefetch() {
		await refetchQueryAsync('test_refetch');
	}

	return (
		<main className="container">
			<h1>Welcome to Tauri + React</h1>

			<div className="row">
				<a href="https://vite.dev" target="_blank">
					<img
						src="/vite.svg"
						className="logo vite"
						alt="Vite logo"
					/>
				</a>
				<a href="https://tauri.app" target="_blank">
					<img
						src="/tauri.svg"
						className="logo tauri"
						alt="Tauri logo"
					/>
				</a>
				<a href="https://react.dev" target="_blank">
					<img
						src={reactLogo}
						className="logo react"
						alt="React logo"
					/>
				</a>
			</div>
			<p>Click on the Tauri, Vite, and React logos to learn more.</p>

			<form
				className="row"
				onSubmit={(e) => {
					e.preventDefault();
					greet();
				}}
			>
				<input
					id="greet-input"
					onChange={(e) => setName(e.currentTarget.value)}
					placeholder="Enter a name..."
				/>
				<button type="submit" disabled={greetLoading}>
					Greet
				</button>
			</form>
			{/* greeting */}
			<div
				style={{
					flexDirection: 'column',
					gap: '0.5rem',
				}}
			>
				{greetLoading && <p>Loading...</p>}
				{greetError && (
					<p style={{ color: 'red' }}>Error: {greetError}</p>
				)}
				{greetData && <p>{greetData}</p>}
			</div>

			{/* Test Success and Error */}
			<div style={{ marginTop: '2rem' }}>
				<button onClick={testSuccessAndError} disabled={testLoading}>
					Test Success and Error
				</button>
				<div
					style={{
						flexDirection: 'column',
						gap: '0.5rem',
						marginTop: '1rem',
						display: 'flex',
					}}
				>
					{testLoading && <p>Loading...</p>}
					{testError && (
						<p style={{ color: 'red' }}>Error: {testError}</p>
					)}
					{testData && <p>{testData}</p>}
				</div>
			</div>

			{/* test refetch */}
			<div style={{ marginTop: '2rem' }}>
				<button onClick={testRefetch} disabled={refetchLoading}>
					Test Refetch
				</button>
				<button
					onClick={() => refetchRefetch()}
					disabled={refetchLoading}
				>
					Refetch again
				</button>
				<div
					style={{
						flexDirection: 'column',
						gap: '0.5rem',
						marginTop: '1rem',
						display: 'flex',
					}}
				>
					{refetchLoading && <p>Loading...</p>}
					{refetchError && (
						<p style={{ color: 'red' }}>Error: {refetchError}</p>
					)}
					{refetchData && <p>{refetchData}</p>}
				</div>
			</div>
		</main>
	);
}

export default App;
