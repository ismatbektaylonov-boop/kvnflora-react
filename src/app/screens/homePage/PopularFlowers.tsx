// import React from "react";
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import VisibilityIcon from '@mui/icons-material/Visibility'
import Card from '@mui/joy/Card'
import CardContent from '@mui/joy/CardContent'
import CardCover from '@mui/joy/CardCover'
import CardOverflow from '@mui/joy/CardOverflow'
import { CssVarsProvider } from '@mui/joy/styles'
import Typography from '@mui/joy/Typography'
import { Box, Container, Stack } from '@mui/material'
import { THEME_ID, ThemeProvider, useTheme } from '@mui/material/styles'

const list = [
	{ productName: 'Lavash', imagePath: '/img/lavash.webp' },
	{ productName: 'Cutlet', imagePath: '/img/cutlet.webp' },
	{ productName: 'Kebab', imagePath: '/img/kebab.webp' },
	{ productName: 'Kebab', imagePath: '/img/kebab-fresh.webp' },
]

export default function PopularFlowers() {
	const materialTheme = useTheme()

	return (
		<div className='popular-flowers-frame'>
			<Container>
				<Stack className='popular-section'>
					<Box className='category-title'>Popular Flowers</Box>
					<ThemeProvider theme={{ [THEME_ID]: materialTheme }}>
						<CssVarsProvider>
							<Stack className='cards-frame'>
								{list.map((ele) => (
									<Card key={ele.imagePath} className='card'>
											<CardCover>
												<img src={ele.imagePath} alt='' />
											</CardCover>
											<CardCover className='card-cover' />
											<CardContent sx={{ justifyContent: 'flex-end' }}>
												<Stack
													sx={{
														direction: 'row',
														justifyContent: 'space-between',
													}}
												>
													<Typography
														level='h2'
														fontSize='lg'
														textColor='#fff'
														mb={1}
													>
														{ele.productName}
													</Typography>

													<Typography
														sx={{
															fontWeight: 'md',
															color: 'neutral.300',
															alignItems: 'center',
															display: 'flex',
														}}
													>
														20
														<VisibilityIcon
															sx={{ fontSize: 25, marginLeft: '5px' }}
														/>
													</Typography>
												</Stack>
											</CardContent>

											<CardOverflow
												sx={{
													display: 'flex',
													gap: 1.5,
													py: 1.5,
													px: 'var(--Card-padding)',
													borderTop: '1px solid',
													height: '60px',
												}}
											>
												<Typography
													startDecorator={<DescriptionOutlinedIcon />}
													textColor='neutral.300'
												>
													This is delicious meal
												</Typography>
											</CardOverflow>
									</Card>
								))}
							</Stack>
						</CssVarsProvider>
					</ThemeProvider>
				</Stack>
			</Container>
		</div>
	)
}
