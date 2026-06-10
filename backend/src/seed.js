import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from './config/db.js'
import Product from './models/Product.js'
import User from './models/User.js'
import PromoCode from './models/PromoCode.js'

const products = [
  { name: 'Organic Honeycrisp Apples', slug: 'organic-honeycrisp-apples', category: 'fruits', price: 4.99, originalPrice: 6.99, unit: 'per lb', weight: '1 lb bag', stock: 50, badge: 'Best Seller', badgeType: 'green', featured: true, description: 'Crisp, sweet organic Honeycrisp apples from the Pacific Northwest.', benefits: ['Rich in fiber', 'High in Vitamin C', 'Antioxidant-rich'], origin: 'Washington State, USA', certifications: ['USDA Organic', 'Non-GMO Project'], images: ['https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&q=80'], rating: 4.8, reviewCount: 124 },
  { name: 'Fresh Strawberries', slug: 'fresh-organic-strawberries', category: 'fruits', price: 5.49, unit: 'per pint', weight: '1 pint (12 oz)', stock: 30, badge: 'New Arrival', badgeType: 'orange', featured: true, description: "Sun-ripened organic strawberries from California's Salinas Valley.", benefits: ['High in Vitamin C', 'Low calorie', 'Rich in antioxidants'], origin: 'Salinas Valley, California', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&q=80'], rating: 4.9, reviewCount: 89 },
  { name: 'Organic Blueberries', slug: 'organic-blueberries', category: 'fruits', price: 6.99, originalPrice: 8.49, unit: 'per pint', weight: '1 pint', stock: 45, badge: 'Sale', badgeType: 'orange', description: 'Plump, sweet organic blueberries loaded with antioxidants.', benefits: ['Superfood', 'Brain health', 'Anti-inflammatory'], origin: 'Oregon, USA', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&q=80'], rating: 4.7, reviewCount: 203 },
  { name: 'Organic Bananas', slug: 'organic-bananas', category: 'fruits', price: 1.99, unit: 'per bunch', weight: '~5-6 bananas', stock: 80, description: 'Perfectly ripe organic bananas, sustainably farmed in Ecuador.', benefits: ['Energy boost', 'Potassium-rich', 'Digestive health'], origin: 'Ecuador', certifications: ['USDA Organic', 'Fair Trade'], images: ['https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=600&q=80'], rating: 4.6, reviewCount: 312 },
  { name: 'Organic Mangoes', slug: 'organic-mangoes', category: 'fruits', price: 7.99, unit: 'per 3-pack', weight: '3 mangoes', stock: 25, badge: 'Seasonal', badgeType: 'green', featured: true, description: 'Luscious, tree-ripened organic mangoes with rich tropical flavor.', benefits: ['Vitamin A & C', 'Digestive enzymes', 'Immune support'], origin: 'Mexico', certifications: ['USDA Organic', 'Rainforest Alliance'], images: ['https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80'], rating: 4.9, reviewCount: 67 },
  { name: 'Organic Broccoli', slug: 'organic-broccoli', category: 'vegetables', price: 3.29, unit: 'per head', weight: '~1.5 lbs', stock: 40, badge: 'Best Seller', badgeType: 'green', featured: true, description: 'Fresh-cut organic broccoli crowns, harvested at peak nutrition.', benefits: ['High in fiber', 'Vitamin K & C', 'Bone health'], origin: 'Central Valley, California', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=600&q=80'], rating: 4.7, reviewCount: 98 },
  { name: 'Heirloom Tomatoes', slug: 'heirloom-tomatoes', category: 'vegetables', price: 5.99, unit: 'per lb', weight: '1 lb (mixed)', stock: 35, badge: 'Heirloom', badgeType: 'orange', featured: true, description: 'A colorful medley of heirloom tomato varieties.', benefits: ['Lycopene-rich', 'Heart health', 'Vitamin C'], origin: 'Local Farms, Vermont', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80'], rating: 4.8, reviewCount: 77 },
  { name: 'Organic Spinach', slug: 'organic-spinach', category: 'vegetables', price: 4.49, originalPrice: 5.49, unit: 'per bag', weight: '5 oz bag', stock: 55, badge: 'Sale', badgeType: 'orange', description: 'Tender baby spinach leaves, triple-washed and ready to eat.', benefits: ['Iron-rich', 'Vitamin K & A', 'Folate'], origin: 'Salinas Valley, California', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&q=80'], rating: 4.6, reviewCount: 156 },
  { name: 'Organic Carrots', slug: 'organic-carrots', category: 'vegetables', price: 2.99, unit: 'per lb', weight: '1 lb bag', stock: 70, description: 'Sweet, crunchy organic carrots freshly harvested.', benefits: ['Beta-carotene', 'Eye health', 'Vitamin A'], origin: 'Fresno, California', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&q=80'], rating: 4.5, reviewCount: 234 },
  { name: 'Organic Bell Peppers', slug: 'organic-bell-peppers', category: 'vegetables', price: 4.99, unit: 'per 3-pack', weight: '3 peppers (mixed)', stock: 42, description: 'A vibrant trio of red, yellow, and green organic bell peppers.', benefits: ['Highest Vitamin C', 'Antioxidants', 'Low calorie'], origin: 'Florida, USA', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&q=80'], rating: 4.7, reviewCount: 89 },
  { name: 'Fresh Basil', slug: 'fresh-organic-basil', category: 'herbs', price: 2.49, unit: 'per bunch', weight: '1 oz bunch', stock: 30, badge: 'Fresh Today', badgeType: 'green', description: 'Fragrant, garden-fresh organic basil with large, aromatic leaves.', benefits: ['Anti-inflammatory', 'Antibacterial', 'Vitamin K'], origin: 'Local Greenhouse, New England', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=600&q=80'], rating: 4.8, reviewCount: 112 },
  { name: 'Organic Kale', slug: 'organic-kale', category: 'herbs', price: 3.99, unit: 'per bunch', weight: '8 oz bunch', stock: 45, badge: 'Superfood', badgeType: 'green', featured: true, description: 'Nutrient-dense curly kale grown organically. A superfood staple.', benefits: ['Vitamin K powerhouse', 'Calcium-rich', 'Iron & Fiber'], origin: 'Hudson Valley, New York', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1524179091875-bf99a9a6af57?w=600&q=80'], rating: 4.6, reviewCount: 178 },
  { name: 'Weekly Veggie Box', slug: 'weekly-veggie-box', category: 'bundles', price: 34.99, originalPrice: 45.00, unit: 'per box', weight: 'Approx. 8 lbs', stock: 20, badge: 'Save 22%', badgeType: 'orange', featured: true, description: 'A hand-curated selection of 8–10 seasonal organic vegetables.', benefits: ['Best value', 'Seasonal variety', 'Free recipe card'], origin: 'Multi-farm sourced, USA', certifications: ['USDA Organic', 'Non-GMO Project'], images: ['https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80'], rating: 4.9, reviewCount: 203, contents: ['Broccoli', 'Spinach', 'Carrots', 'Bell Peppers', 'Kale', 'Tomatoes'] },
  { name: 'Fruit Lovers Box', slug: 'fruit-lovers-box', category: 'bundles', price: 39.99, originalPrice: 52.00, unit: 'per box', weight: 'Approx. 6 lbs', stock: 18, badge: 'Save 23%', badgeType: 'orange', featured: true, description: 'A premium selection of 6–8 seasonal organic fruits.', benefits: ['Best value', 'Gift-ready packaging'], origin: 'Multi-farm sourced, USA & Mexico', certifications: ['USDA Organic', 'Fair Trade'], images: ['https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&q=80'], rating: 4.8, reviewCount: 145, contents: ['Apples', 'Strawberries', 'Blueberries', 'Bananas', 'Mangoes'] },
  { name: 'Organic Pumpkin', slug: 'organic-pumpkin', category: 'seasonal', price: 8.99, unit: 'each', weight: '3–4 lbs', stock: 22, badge: 'Seasonal', badgeType: 'orange', description: 'Small sugar pumpkins ideal for roasting, pureeing, and baking.', benefits: ['Beta-carotene', 'Fiber-rich', 'Immune support'], origin: 'New England Farms, USA', certifications: ['USDA Organic'], images: ['https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=600&q=80'], rating: 4.6, reviewCount: 48 },
]

const promoCodes = [
  { code: 'WELCOME10', type: 'percentage', value: 10, minOrderValue: 0,  description: '10% off your first order',  isActive: true },
  { code: 'ORGANIC20', type: 'percentage', value: 20, minOrderValue: 30, description: '20% off orders over $30',   isActive: true },
  { code: 'SAVE5',     type: 'fixed',      value: 5,  minOrderValue: 25, description: '$5 off orders over $25',    isActive: true },
  { code: 'FREESHIP',  type: 'fixed',      value: 4.99, minOrderValue: 0, description: 'Free delivery on any order', isActive: true },
]

const seed = async () => {
  await connectDB()
  console.log('🌱 Seeding database...')
  try {
    await Product.deleteMany()
    await PromoCode.deleteMany()

    const insertedProducts = await Product.insertMany(products)
    console.log(`✅ Seeded ${insertedProducts.length} products`)

    const insertedPromos = await PromoCode.insertMany(promoCodes)
    console.log(`✅ Seeded ${insertedPromos.length} promo codes`)

    const existing = await User.findOne({ email: 'admin@greenbasket.com' })
    if (!existing) {
      await User.create({ name: 'Admin', email: 'admin@greenbasket.com', password: 'admin123', role: 'admin' })
      console.log('✅ Admin user created: admin@greenbasket.com / admin123')
    } else {
      console.log('ℹ️  Admin user already exists')
    }

    console.log('🎉 Database seeded successfully!')
  } catch (err) {
    console.error('❌ Seed error:', err)
  } finally {
    await mongoose.disconnect()
    process.exit(0)
  }
}

seed()
