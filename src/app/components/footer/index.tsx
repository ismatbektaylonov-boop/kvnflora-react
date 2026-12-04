import { Box, Container, Stack } from '@mui/material'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Footers = styled.div`
	width: 100%;
	height: 590px;
	display: flex;
	background: #343434;
	background-size: cover;
`

export default function Footer() {
	const authMember = null
	return (
		<Footers>
			<Container>
				<Stack direction={'row'} sx={{ mt: '94px' }}>
					<Stack direction={'column'} style={{ width: '340px' }}>
						<Box>
							<img width={'100px'} src={'/icons/burak.svg'} alt='logo' />
						</Box>
						<Box className={'foot-desc-txt'}>
							Flowers are the most beautiful creations of nature. They are a
							symbol of love, beauty, and happiness. Flowers are used to express
							emotions and convey messages. They are also used in various
							ceremonies and rituals. Flowers have been a part of human culture
							for centuries and continue to be an important part of our lives.
						</Box>
						<Box className='sns-context'>
							<img src={'/icons/facebook.svg'} alt='facebook' />
							<img src={'/icons/twitter.svg'} alt='twitter' />
							<img src={'/icons/instagram.svg'} alt='instagram' />
							<img src={'/icons/youtube.svg'} alt='youtube' />
						</Box>
					</Stack>
					<Stack sx={{ ml: '288px' }} direction={'row'}>
						<Stack>
							<Box>
								<Box className={'foot-category-title'}>Bo'limlar</Box>
								<Box className={'foot-category-link'}>
									<Link to='/'>Home</Link>
									<Link to='/products'>Products</Link>
									{authMember && <Link to='/orders'>Orders</Link>}
									<Link to='/help'>Help</Link>
								</Box>
							</Box>
						</Stack>
						<Stack sx={{ ml: '100px' }}>
							<Box>
								<Box className={'foot-category-title'}>Find us</Box>
								<Box
									sx={{
										mt: '20px',
										flexDirection: 'column',
										justifyContent: 'space-between',
									}}
									className={'foot-category-link'}
								>
									<Box className={'find-us'} sx={{ flexDirection: 'row' }}>
										<span>L.</span>
										<div>NYU YORK, USA</div>
									</Box>
									<Box className={'find-us'}>
										<span>P.</span>
										<div>+1 123 456 789</div>
									</Box>
									<Box className={'find-us'}>
										<span>E.</span>
										<div>abcdefg@gmail.com</div>
									</Box>
									<Box className={'find-us'}>
										<span>H.</span>
										<div>Visit 24 hours</div>
									</Box>
								</Box>
							</Box>
						</Stack>
					</Stack>
				</Stack>
				<Stack
					style={{ border: '1px solid #C5C8C9', width: '100%', opacity: '0.2' }}
					sx={{ mt: '80px' }}
				></Stack>
				<Stack className={'copyright-txt'}>
					© 2026 KVN FLORA. All Rights Reserved.
				</Stack>
			</Container>
		</Footers>
	)
}
