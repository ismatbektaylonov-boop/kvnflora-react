import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import SearchRounded from '@mui/icons-material/SearchRounded'
import TuneRounded from '@mui/icons-material/TuneRounded'
import { useRef, useState, type FormEvent } from 'react'
import { productCollections } from '../../../lib/data/productCollections'

interface CatalogFiltersProps {
	collection: string
	searchTerm: string
	minPrice?: number
	maxPrice?: number
	onCollectionChange: (collection: string) => void
	onSearch: (search: string) => void
	onPriceChange: (minPrice: string, maxPrice: string) => void
	onReset: () => void
}

const collections = [{ slug: '', label: 'All products' }, ...productCollections]

export default function CatalogFilters({
	collection, searchTerm, minPrice, maxPrice,
	onCollectionChange, onSearch, onPriceChange, onReset,
}: CatalogFiltersProps) {
	const [expanded, setExpanded] = useState(false)
	const searchForm = useRef<HTMLFormElement>(null)
	const priceForm = useRef<HTMLFormElement>(null)
	const maximumInput = useRef<HTMLInputElement>(null)

	function applySearch(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const search = String(new FormData(event.currentTarget).get('search') ?? '')
		const trimmedSearch = search.trim().slice(0, 100)
		const input = event.currentTarget.elements.namedItem('search') as HTMLInputElement
		input.value = trimmedSearch
		onSearch(trimmedSearch)
	}

	function applyPrices(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const values = new FormData(event.currentTarget)
		const minimum = String(values.get('minPrice') ?? '')
		const maximum = String(values.get('maxPrice') ?? '')

		if (minimum && maximum && Number(minimum) > Number(maximum)) {
			maximumInput.current?.setCustomValidity('Enter a maximum price at or above the minimum.')
			maximumInput.current?.reportValidity()
			return
		}

		onPriceChange(minimum, maximum)
	}

	function resetFilters() {
		searchForm.current?.reset()
		priceForm.current?.reset()
		maximumInput.current?.setCustomValidity('')
		onReset()
	}

	return (
		<aside className='flora-catalog__filters' aria-label='Product filters'>
			<h2 className='flora-catalog__filter-heading'>
				Filters <TuneRounded aria-hidden='true' />
			</h2>
			<button
				type='button'
				className='flora-catalog__filter-toggle'
				aria-expanded={expanded}
				aria-controls='catalog-filter-fields'
				onClick={() => setExpanded(previous => !previous)}
			>
				<TuneRounded aria-hidden='true' /> Filters
				<ChevronRightRounded aria-hidden='true' />
			</button>
			<div id='catalog-filter-fields' className='flora-catalog__filter-fields' data-expanded={expanded}>
				<form ref={searchForm} className='flora-catalog__search' role='search' aria-label='Flower catalog' onSubmit={applySearch}>
					<input
						key={searchTerm}
						type='search'
						name='search'
						aria-label='Search flowers'
						placeholder='Search flowers'
						defaultValue={searchTerm}
						maxLength={100}
					/>
					<button type='submit' aria-label='Search'>
						<SearchRounded aria-hidden='true' />
					</button>
				</form>
				<div className='flora-catalog__collections' role='group' aria-label='Collection'>
					{collections.map(({ slug, label }) => (
						<button
							key={slug}
							type='button'
							aria-pressed={collection === slug}
							onClick={() => onCollectionChange(slug)}
						>
							{label} <ChevronRightRounded aria-hidden='true' />
						</button>
					))}
				</div>
				<form
					ref={priceForm}
					className='flora-catalog__price'
					onInput={() => maximumInput.current?.setCustomValidity('')}
					onSubmit={applyPrices}
				>
					<fieldset>
						<legend>Price</legend>
						<div className='flora-catalog__price-fields'>
							<label>
								Minimum
								<span className='flora-catalog__currency'>
									<span aria-hidden='true'>$</span>
									<input key={minPrice} type='number' name='minPrice' min='0' step='0.01' placeholder='Any' defaultValue={minPrice} />
								</span>
							</label>
							<label>
								Maximum
								<span className='flora-catalog__currency'>
									<span aria-hidden='true'>$</span>
									<input key={`${minPrice}-${maxPrice}`} ref={maximumInput} type='number' name='maxPrice' min='0' step='0.01' placeholder='Any' defaultValue={maxPrice} />
								</span>
							</label>
						</div>
					</fieldset>
					<button type='submit' className='flora-catalog__apply'>Apply price</button>
				</form>
				<button type='button' className='flora-button flora-catalog__reset' onClick={resetFilters}>
					Reset filters
				</button>
			</div>
		</aside>
	)
}
