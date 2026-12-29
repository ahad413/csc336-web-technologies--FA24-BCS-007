require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const { P } = require('./config');

const img = (code, size = '2000Wx2000H') => `https://www.dawlance.com.pk/media/resize/${code}.png/${size}/image.webp`;
const rows = [
  ['Mega T+ Inverter 10 CO', 78999, 'Air Conditioners', img('F01000049100_MDM2_LOW_1', '1000Wx1000H'), 'Inverter split AC with 4D airflow, health filters and self-cleaning.'],
  ['Chrome Inverter 20 (Copper Stamp)', 114200, 'Air Conditioners', img('F01000028200_MDM2_LOW_1', '1000Wx1000H'), 'Inverter split AC with a copper condenser for larger rooms.'],
  ['SIGN NEW OUTLOOK CF-91998 Freezer', 110000, 'Refrigerators', img('F11021023430_MDM2_LOW_1', '530Wx530H'), 'Chest freezer with a large storage capacity.'],
  ['DSS-9055 INV INOX Refrigerator', 245924, 'Refrigerators', img('F01000000284_MDM2_LOW_1'), 'Side-by-side inverter refrigerator with an inox finish.'],
  ['DWT 255 C Top Load Washing Machine', 50552, 'Washing Machines', img('F01000000149_MDM2_LOW_1'), 'Automatic top load washing machine for family use.'],
  ['MWO DW-115-CHZP Microwave Oven', 37999, 'Microwave Ovens', img('F11061012200_MDM2_LOW_1'), 'Microwave oven for heating and everyday cooking.'],
  ['Canvas Series Android TV 43 inch', 88500, 'Televisions', img('F01000020300_LO1_20240415_143341'), '43 inch Android smart TV.', 0],
  ['DWF 7120 W INV Front Load Washing Machine', 130423, 'Washing Machines', img('F01000000222_7106191100_LO1_20190911_095452'), 'Front load inverter washing machine.'],
  // cheap items so that a cart can stay below the free shipping amount
  ['AC Remote Cover', 250, 'Accessories', '', 'Protective cover for an AC remote.'],
  ['Microwave Plate Cover', 350, 'Accessories', '', 'Reusable splash cover for microwave heating.'],
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(rows.slice(0, P).map(([name, price, category, image, description, stock]) =>
    ({ name, price, category, image, description, stock })));
  console.log(`Seeded ${P} products`);
  await mongoose.disconnect();
}

seed().catch((err) => { console.error('Seeding failed:', err.message); process.exit(1); });
