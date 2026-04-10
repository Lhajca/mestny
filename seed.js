const db = require('./data/database');
const bcrypt = require('bcryptjs');

// Wipe existing data
db.prepare('DELETE FROM products').run();
db.prepare('DELETE FROM admins').run();
db.prepare("DELETE FROM sqlite_sequence WHERE name='products'").run();

const products = [
  {
    name: 'For My Ex',
    slug: 'for-my-ex',
    price: 180,
    original_price: null,
    description: 'Say it with your back. Front: MESTONY chest logo. Back: "MY EX IS MY BIGGEST FAN" — because they never stopped watching. 220gsm oversized tee.',
    category: 'tshirts',
    sizes: JSON.stringify(['S','M','L','XL','XXL']),
    colors: JSON.stringify(['Black']),
    stock: 100,
    featured: 1,
    new_arrival: 1,
    image: '/images/tee-for-my-ex.jpg'
  },
  {
    name: 'Zero To Hero',
    slug: 'zero-to-hero',
    price: 180,
    original_price: null,
    description: '"CHABAB ZERO TO FUTURE HERO" — for everyone who started from nothing and kept going. MESTONY chest logo. 220gsm oversized fit.',
    category: 'tshirts',
    sizes: JSON.stringify(['S','M','L','XL','XXL']),
    colors: JSON.stringify(['Black']),
    stock: 100,
    featured: 1,
    new_arrival: 1,
    image: '/images/tee-zero-to-hero.jpg'
  }
];

const insertProduct = db.prepare(`
  INSERT INTO products (name, slug, price, original_price, description, category, sizes, colors, stock, featured, new_arrival, image)
  VALUES (@name, @slug, @price, @original_price, @description, @category, @sizes, @colors, @stock, @featured, @new_arrival, @image)
`);

for (const p of products) {
  insertProduct.run(p);
}

const adminPassword = bcrypt.hashSync('mestony2024', 10);
db.prepare('INSERT OR REPLACE INTO admins (username, password) VALUES (?, ?)').run('admin', adminPassword);

console.log('✅ Database seeded!');
console.log('👕 Products: 2 (For My Ex, Zero To Hero)');
console.log('🔐 Admin login: admin / mestony2024');
