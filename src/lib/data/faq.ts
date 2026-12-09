import { formatPrice, freeDeliveryMinimumCents } from '../config'
import { terms } from './terms'

export const faq: {
	id: string
	question: string
	answer: string
	notes?: readonly string[]
}[] = [
	{
		id: 'help-flower-care',
		question: 'How do I care for fresh-cut flowers?',
		answer: 'Trim the stems at an angle and remove any leaves that would sit below the waterline. Use a clean vase with fresh water, change the water every few days, and keep your flowers somewhere cool, away from direct sunlight and heat.',
	},
	{
		id: 'help-delivery',
		question: 'How much does delivery cost?',
		answer: `Delivery costs ${formatPrice(5)} and is free when your order subtotal is at least ${formatPrice(freeDeliveryMinimumCents / 100)}. Your shopping bag shows the delivery charge before checkout.`,
	},
	{
		id: 'help-returns',
		question: 'What should I have ready for a return inquiry?',
		answer: 'Email customer care with the order number from My Orders and tell us which flowers or items are affected. If your flowers arrived damaged, include photos of the arrangement and packaging.',
	},
	{
		id: 'help-ordering',
		question: 'How do I place an order?',
		answer: 'Choose your flowers, add them to your shopping bag, and follow the prompts to place your order.',
		notes: terms,
	},
	{
		id: 'help-order-status',
		question: 'Where can I see my orders?',
		answer: 'Sign in and open My Orders to see your Pending, In Progress, and Completed orders. Each order shows its number, items, and delivery charge.',
	},
	{
		id: 'help-cancellations',
		question: 'Can I cancel an order?',
		answer: 'Open the Pending tab in My Orders and select Cancel order. Cancellation is available while the order is pending.',
	},
	{
		id: 'help-profile',
		question: 'Where can I update my profile?',
		answer: 'Open My Account to change your name, phone number, delivery address, profile photo, or bio. Select Save profile to apply your changes.',
	},
]
