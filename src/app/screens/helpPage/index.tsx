import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../../../css/help.css'
import { faq } from '../../../lib/data/faq'
import { terms } from '../../../lib/data/terms'

const helpSections = ['FAQ', 'Ordering', 'Account and Orders'] as const

export default function HelpPage() {
	const [section, setSection] = useState<(typeof helpSections)[number]>('FAQ')

	return (
		<main className='flora-main' id='main-content' tabIndex={-1}>
			<div className='flora-content flora-shell'>
				<h1>Help</h1>
				<div
					className='flora-order-filter'
					role='group'
					aria-label='Help topics'
				>
					{helpSections.map(topic => (
						<button
							key={topic}
							type='button'
							aria-pressed={section === topic}
							onClick={() => setSection(topic)}
						>
							{topic}
						</button>
					))}
				</div>
				{section === 'FAQ' && (
					<section
						className='flora-faq'
						aria-label='Frequently asked questions'
					>
						{faq.map(({ question, answer }) => (
							<details key={question}>
								<summary>{question}</summary>
								<p>{answer}</p>
							</details>
						))}
					</section>
				)}
				{section === 'Ordering' && (
					<ul>
						{terms.map(term => (
							<li key={term}>{term}</li>
						))}
					</ul>
				)}
				{section === 'Account and Orders' && (
					<div className='flora-actions'>
						<Link className='flora-button' to='/member-page'>
							My Account
						</Link>
						<Link className='flora-button' to='/orders'>
							My Orders
						</Link>
					</div>
				)}
			</div>
		</main>
	)
}
