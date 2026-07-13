// Run: node seeder.js  -> to insert sample products & admin user
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const User = require("./models/User");

dotenv.config();
connectDB();

const products = [
  { name: "iPhone 15", brand: "Apple", price: 79999, ram: "6GB", storage: "128GB", processor: "A16 Bionic", battery: "3349mAh", camera: "48MP Dual", description: "Apple iPhone 15 with Dynamic Island and USB-C.", image: "https://i.pinimg.com/736x/30/95/b1/3095b1417854248b35d2ba9416520714.jpg" },
  { name: "Galaxy S24", brand: "Samsung", price: 74999, ram: "8GB", storage: "256GB", processor: "Snapdragon 8 Gen 3", battery: "4000mAh", camera: "50MP Triple", description: "Samsung Galaxy S24 with AI features.", image: "https://api.samsungmobilepress.com/api/v1/file/FC05AE750AD6EB0673D9E9D4C157D4FDCA91C0319D37B2827A4ACC850D3D124959298BB89A1D18EEB9531CE7B6BDB56BB43890C99A07EF46FFD865333FEC385C3A4ECDA52E32E217D32C2807BAAF403A9124FE24BD2AD9F141EA995A91D14E9095EC253173B6A26FE1DB745A586CC1ADDE7D6D440FA45C94CA365A5CF1A540E7" },
  { name: "OnePlus 12", brand: "OnePlus", price: 64999, ram: "12GB", storage: "256GB", processor: "Snapdragon 8 Gen 3", battery: "5400mAh", camera: "50MP Triple Hasselblad", description: "Flagship killer with fast charging.", image: "https://oasis.opstatics.com/content/dam/oasis/page/2023/cn/12/12-green.png" },
  { name: "Redmi Note 13 Pro", brand: "Xiaomi", price: 24999, ram: "8GB", storage: "128GB", processor: "Snapdragon 7s Gen 2", battery: "5100mAh", camera: "200MP", description: "Great camera phone for the price.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSB40yL2hcfTF9v2q9Mm8mgOyjqLB9Hr4iViiqnczekQ&s=10" },
  { name: "Vivo V29", brand: "Vivo", price: 32999, ram: "8GB", storage: "128GB", processor: "Dimensity 7200", battery: "4600mAh", camera: "50MP OIS", description: "Stylish design with portrait camera.", image: "https://in-exstatic-vivofs.vivo.com/gdHFRinHEMrj3yPG/1695699525608/226baaaaf95e26f22b367ad3e5a05151.png" },
  { name: "Oppo Reno 11", brand: "Oppo", price: 29999, ram: "8GB", storage: "256GB", processor: "Dimensity 7050", battery: "4600mAh", camera: "50MP Portrait", description: "Slim design with great selfie camera.", image: "https://www.oppo.com/content/dam/oppo/common/mkt/v2-2/reno11-f-5g-en/listpage/reno11-f-427-600-purple.png" },
  { name: "Realme GT 6", brand: "Realme", price: 39999, ram: "12GB", storage: "256GB", processor: "Snapdragon 8s Gen 3", battery: "5500mAh", camera: "50MP Sony", description: "Performance flagship for gamers.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV6W-dXjsrYdIsSVTq3gF4uAlrBdkSyVx97tFM5oaGfQ&s=10" },
  { name: "Moto Edge 50 Pro", brand: "Motorola", price: 31999, ram: "12GB", storage: "256GB", processor: "Snapdragon 7 Gen 3", battery: "4500mAh", camera: "50MP OIS", description: "Curved display with pure Android.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzE1z4DEwPCA-CUTBNeGb1DkltZa67jQnCA2JCmblXWhbjGxvUPuFyaFL6&s=10" },
  { name: "Nothing Phone 2a", brand: "Nothing", price: 23999, ram: "8GB", storage: "128GB", processor: "Dimensity 7200 Pro", battery: "5000mAh", camera: "50MP Dual", description: "Unique glyph interface design.", image: "https://media-ik.croma.com/Croma%20Assets/Communication/Mobiles/Images/308987_0_wcvjeh.png" },
  { name: "Pixel 8", brand: "Google Pixel", price: 65999, ram: "8GB", storage: "128GB", processor: "Google Tensor G3", battery: "4575mAh", camera: "50MP AI", description: "Best in class computational photography.", image: "https://fonezone.com/cdn/shop/files/Untitled_7_60331e42-0a1e-42b7-979e-2fcb47bbaab1.png?v=1759835573" },
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany({ role: "admin" });

    await Product.insertMany(products);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);
    await User.create({
      name: "Admin",
      email: "admin@mobileshop.com",
      phone: "9999999999",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Data Imported! Admin login -> admin@mobileshop.com / admin123");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
