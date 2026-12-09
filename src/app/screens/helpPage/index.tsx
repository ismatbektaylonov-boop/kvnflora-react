import ArrowForward from '@mui/icons-material/ArrowForward'
import LocalFloristOutlined from '@mui/icons-material/LocalFloristOutlined'
import LocalShippingOutlined from '@mui/icons-material/LocalShippingOutlined'
import ReplayOutlined from '@mui/icons-material/ReplayOutlined'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../../../css/customer-pages.css'
import '../../../css/help.css'
import '../../../css/order.css'
import { faq } from '../../../lib/data/faq'

const supportEmail = 'example@gmail.com'

const topics = [
	{ id: 'help-flower-care', title: 'Flower Care', description: 'Keep your blooms fresh.', Icon: LocalFloristOutlined },
	{ id: 'help-delivery', title: 'Delivery', description: 'Check delivery costs and free delivery.', Icon: LocalShippingOutlined },
	{ id: 'help-returns', title: 'Returns', description: 'Get help with a return inquiry.', Icon: ReplayOutlined },
]

export default function HelpPage() {
	const { hash, key } = useLocation()
	const [expanded, setExpanded] = useState(() => new Set(['help-flower-care']))

	useEffect(() => {
		const id = hash.slice(1)
		if (!faq.some(question => question.id === id)) return
		setExpanded(previous => previous.has(id) ? previous : new Set(previous).add(id))
		document.getElementById(id)?.focus({ preventScroll: true })
	}, [hash, key])

	function toggleQuestion(id: string) {
		setExpanded(previous => {
			const next = new Set(previous)
			if (next.has(id)) next.delete(id)
			else next.add(id)
			return next
		})
	}

	return (
		<main className='flora-main flora-customer-page' id='main-content' tabIndex={-1}>
			<header className='flora-orders-hero flora-help-hero'>
				<img src={`${import.meta.env.BASE_URL}img/home/kvnflora-story.webp`} width={2172} height={724} alt='' />
				<div className='flora-shell flora-orders-hero__copy'>
					<h1 className='flora-customer-title'>How can we help?</h1>
				</div>
			</header>
			<div className='flora-content flora-shell flora-customer-content'>
				<nav className='flora-help-topics' aria-label='Help topics'>
					{topics.map(({ id, title, description, Icon }) => (
						<Link
							className='flora-help-topic'
							key={id}
							to={`#${id}`}
							aria-labelledby={`${id}-topic`}
							aria-describedby={`${id}-description`}
						>
							<span className='flora-help-topic__icon'><Icon /></span>
							<span>
								<strong id={`${id}-topic`}>{title}</strong>
								<span className='flora-help-topic__description' id={`${id}-description`}>{description}</span>
							</span>
							<ArrowForward className='flora-help-topic__arrow' />
						</Link>
					))}
				</nav>
				<div className='flora-help-layout'>
					<aside className='flora-help-support' aria-labelledby='flora-help-support-title'>
						<h2 id='flora-help-support-title'>Customer care</h2>
						<div className='flora-help-support__card'>
							<h3>Still need help?</h3>
							<p>Include your order number when emailing about a delivery or return.</p>
							<a href={`mailto:${supportEmail}`}>{supportEmail}</a>
						</div>
						<nav className='flora-help-shortcuts' aria-label='Order and account help'>
							<Link className='flora-text-link' to='/orders'>My Orders <ArrowForward /></Link>
							<Link className='flora-text-link' to='/member-page'>My Account <ArrowForward /></Link>
						</nav>
					</aside>
					<section className='flora-faq' aria-labelledby='flora-help-faq-title'>
						<h2 id='flora-help-faq-title'>Frequently asked questions</h2>
						{faq.map(({ id, question, answer, notes }) => {
							const open = expanded.has(id)
							return (
								<div className='flora-faq__item' key={id}>
									<h3>
										<button
											id={id}
											type='button'
											aria-expanded={open}
											aria-controls={`${id}-answer`}
											onClick={() => toggleQuestion(id)}
										>
											{question}
											<span className='flora-faq__indicator' aria-hidden='true' />
										</button>
									</h3>
									<div
										className='flora-faq__panel'
										id={`${id}-answer`}
										aria-hidden={!open}
										inert={!open}
									>
										<div className='flora-faq__clip'>
											<div className='flora-faq__answer'>
												<p>{answer}</p>
												{notes && <ul>{notes.map(note => <li key={note}>{note}</li>)}</ul>}
											</div>
										</div>
									</div>
								</div>
							)
						})}
					</section>
				</div>
			</div>
		</main>
	)
}
