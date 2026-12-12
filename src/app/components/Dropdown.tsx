import InputBase from '@mui/material/InputBase'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useId } from 'react'
import '../../css/dropdown.css'

type DropdownOption = {
	value: string
	label: string
	disabled?: boolean
	tone?: 'success' | 'warning' | 'info' | 'danger'
}

export default function Dropdown({
	label,
	options,
	value,
	onChange,
	name,
	disabled,
}: {
	label: string
	options: readonly DropdownOption[]
	value: string
	onChange: (value: string) => void
	name?: string
	disabled?: boolean
}) {
	const labelId = useId()
	const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
	const selected = options.find(option => option.value === value)

	return (
		<div className='flora-dropdown' data-tone={selected?.tone}>
			<span className='flora-dropdown__label' id={labelId}>{label}</span>
			<Select
				className='flora-dropdown__control'
				input={<InputBase />}
				labelId={labelId}
				name={name}
				value={value}
				disabled={disabled}
				onChange={event => onChange(event.target.value)}
				MenuProps={{
					transitionDuration: reduceMotion ? 0 : 160,
					slotProps: {
						paper: { className: 'flora-dropdown__menu' },
						list: { className: 'flora-dropdown__options' },
					},
				}}
			>
				{options.map(option => (
					<MenuItem
						key={option.value}
						value={option.value}
						disabled={option.disabled}
						data-tone={option.tone}
						className='flora-dropdown__option'
					>
						{option.label}
					</MenuItem>
				))}
			</Select>
		</div>
	)
}
