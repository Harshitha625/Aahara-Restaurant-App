import samosaImage from '../assets/images/samosa.jpeg'
import paneerImage from '../assets/images/paneer.jpeg'
import momosImage from '../assets/images/momos.jpeg'
import chickenRollsImage from '../assets/images/chicken-rolls.jpeg'
import fishFryImage from '../assets/images/fish-fry.jpeg'
import chickenCurryImage from '../assets/images/chicken-curry.jpeg'
import eggCurryImage from '../assets/images/egg-curry.jpeg'
import prawnsImage from '../assets/images/Tandoori Prawns Platter 🦐.jpeg'
import garlicNoodlesImage from '../assets/images/garlic-noodles.jpeg'
import frenchFriesImage from '../assets/images/french-fries.jpeg'
import crunchesImage from '../assets/images/crunches.jpeg'
import gulabJamunImage from '../assets/images/gulab-jamun.jpeg'
import redVelvetImage from '../assets/images/Red velvet cake.jpeg'
import chocoCakeImage from '../assets/images/choco-cake.jpeg'
import chocoCreamImage from '../assets/images/choco-cream.jpeg'

export const menuCategories = [
  'All',
  'Starters',
  'Main Course',
  'Sides',
  'Desserts',
]

export const menuItems = [
  { id: 'samosa', name: 'Samosa', category: 'Starters', price: 149, description: 'Crisp pastry with spiced potato and peas', vegetarian: true, image: samosaImage },
  { id: 'paneer', name: 'Paneer Tikka', category: 'Starters', price: 249, description: 'Chargrilled paneer, peppers and house spices', vegetarian: true, image: paneerImage },
  { id: 'momos', name: 'Momos', category: 'Starters', price: 199, description: 'Steamed dumplings with a tangy chilli dip', vegetarian: true, image: momosImage },
  { id: 'chicken-rolls', name: 'Chicken Rolls', category: 'Starters', price: 229, description: 'Flaky rolls filled with spiced chicken', vegetarian: false, image: chickenRollsImage },
  { id: 'fish-fry', name: 'Fish Fry', category: 'Starters', price: 299, description: 'Coastal-style fish with aromatic masala', vegetarian: false, image: fishFryImage },
  { id: 'chicken-curry', name: 'Chicken Curry', category: 'Main Course', price: 349, description: 'Slow-cooked chicken in a rich homestyle gravy', vegetarian: false, image: chickenCurryImage },
  { id: 'egg-curry', name: 'Egg Curry', category: 'Main Course', price: 249, description: 'Boiled eggs in a fragrant onion-tomato curry', vegetarian: false, image: eggCurryImage },
  { id: 'tandoori-prawns', name: 'Tandoori Prawns Platter', category: 'Main Course', price: 499, description: 'Tandoor-roasted prawns with mint chutney', vegetarian: false, image: prawnsImage },
  { id: 'garlic-noodles', name: 'Garlic Noodles', category: 'Sides', price: 219, description: 'Wok-tossed noodles with garlic and spring onion', vegetarian: true, image: garlicNoodlesImage },
  { id: 'french-fries', name: 'French Fries', category: 'Sides', price: 149, description: 'Golden fries with house seasoning', vegetarian: true, image: frenchFriesImage },
  { id: 'crunches', name: 'Crunches', category: 'Sides', price: 179, description: 'Crispy savoury bites with a chilli-lime finish', vegetarian: true, image: crunchesImage },
  { id: 'gulab-jamun', name: 'Gulab Jamun', category: 'Desserts', price: 149, description: 'Warm khoya dumplings in fragrant cardamom syrup', vegetarian: true, image: gulabJamunImage },
  { id: 'red-velvet', name: 'Red Velvet Cake', category: 'Desserts', price: 249, description: 'Soft cocoa sponge with cream cheese frosting', vegetarian: true, image: redVelvetImage },
  { id: 'choco-cake', name: 'Chocolate Cake', category: 'Desserts', price: 229, description: 'Rich chocolate sponge with silky ganache', vegetarian: true, image: chocoCakeImage },
  { id: 'choco-cream', name: 'Chocolate Cream', category: 'Desserts', price: 199, description: 'Creamy chocolate dessert with a delicate finish', vegetarian: true, image: chocoCreamImage },
]
