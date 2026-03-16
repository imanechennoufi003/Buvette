CREATE DATABASE IF NOT EXISTS buvette_estsb;
USE buvette_estsb;
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'staff', 'student') DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price INT NOT NULL,
    image_url VARCHAR(255),
    badge VARCHAR(20),
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    total_price INT NOT NULL,
    status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT DEFAULT 1,
    price INT NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE TABLE IF NOT EXISTS promo_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    discount_percent INT NOT NULL,
    discount_amount INT,
    max_uses INT,
    uses_count INT DEFAULT 0,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at DATETIME
);

ALTER TABLE orders ADD COLUMN promo_code VARCHAR(50);
ALTER TABLE orders ADD COLUMN promo_discount INT DEFAULT 0;
ALTER TABLE orders ADD COLUMN card_number VARCHAR(20);
ALTER TABLE orders ADD COLUMN card_holder VARCHAR(100);
ALTER TABLE orders ADD COLUMN payment_date TIMESTAMP;

INSERT INTO promo_codes (code, discount_percent, max_uses, active) VALUES
('BIENVENUE', 10, 100, true),
('ETUDIANT', 15, 200, true),
('FRIENDS20', 20, 50, true);

INSERT INTO categories (name) VALUES 
('Plat Principal'),
('Desert'),
('Bol Fruits'),
('Boissans'),
('Menu Spécial');

INSERT INTO products (category_id, name, description, price, image_url, badge) VALUES
(1, "Sandwitch Omelette", "Omelette moelleuse dans un pain frais", 5, "https://images.unsplash.com/photo-1628198759083-d5d852028686?w=400&q=80", ""),
(1, "Sandwitch Thon", "Thon, crudites et mayonnaise", 8, "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80", ""),
(1, "Sandwitch Poulet", "Poulet marine grille avec sauce", 10, "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80", ""),
(1, "Mini Pizza", "Petite pizza margarita fondante", 5, "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=400&q=80", ""),
(1, "Pizza Thon", "Pizza au thon, olives et fromage", 15, "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80", ""),
(1, "Pizza Poulet", "Pizza au poulet, champignons et fromage", 17, "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80", ""),
(1, "Pizza Viande Hachee", "Pizza classique a la viande hachee", 20, "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80", ""),
(1, "Pizza Morceaux", "Part de pizza fondante et gouteuse", 5, "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", ""),
(1, "Hamburger Simplet", "Steak hache, salade, tomate et sauce", 15, "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", ""),
(1, "Hamburger Extras", "Double steak, fromage et supplements", 20, "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80", ""),
(1, "Frites", "Frites dorees et croustillantes", 5, "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80", ""),
(1, "Sauces", "Assortiment de sauces au choix", 2, "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400&q=80", ""),
(2, "Cake Morceaux", "Delicieuse part de cake fait maison", 5, "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80", ""),
(3, "Pomme", "Pomme fraiche et croquante", 3, "https://images.unsplash.com/photo-1560806887-1e4cd0b6bcc6?w=400&q=80", ""),
(3, "Orange", "Orange juteuse et sucree", 3, "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400&q=80", ""),
(3, "Banane", "Banane douce pleine d'energie", 3, "https://images.unsplash.com/photo-1571501679680-a971d73d8bc2?w=400&q=80", ""),
(4, "Ice Coffee", "Cafe glace rafraichissant", 8, "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&q=80", ""),
(4, "Cafe Normal", "Cafe noir classique", 7, "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80", ""),
(4, "Cappochino", "Cafe mousseux au lait", 10, "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80", ""),
(4, "Cafe Italiano", "Expresso intense a l'italienne", 7, "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&q=80", ""),
(4, "Milk Shake", "Boisson cremeuse et onctueuse", 10, "https://images.unsplash.com/photo-1572490122747-3968b75bb8fc?w=400&q=80", ""),
(4, "Jus panache", "Melange fruite rafraichissant", 10, "https://images.unsplash.com/photo-1622597467836-f38240662c89?w=400&q=80", ""),
(4, "Jus d'avocat", "Jus d'avocat riche et veloute", 10, "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400&q=80", ""),
(4, "Jus d'orange", "Pur jus presse d'oranges", 8, "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80", ""),
(4, "Eau Minerale", "Bouteille d'eau fraiche", 2, "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=400&q=80", ""),
(4, "Hotchocolate", "Chocolat chaud reconfortant", 8, "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80", ""),
(5, "Couscous", "Couscous traditionnel aux legumes", 20, "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", ""),
(5, "Laben", "Lait fermente frais", 5, "https://images.unsplash.com/photo-1556881286-fc6915169721?w=400&q=80", "");

-- ========== MESSAGES TABLE ==========
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT,
    receiver_id INT,
    content TEXT,
    type ENUM('text','audio','image') DEFAULT 'text',
    audio_url VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (receiver_id) REFERENCES users(id)
);

-- ========== FEEDBACK TABLE ==========
CREATE TABLE IF NOT EXISTS feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    product_id INT NULL,
    rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- ========== CONTACTS TABLE ==========
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    contact_user_id INT,
    nickname VARCHAR(100),
    UNIQUE KEY unique_contact (user_id, contact_user_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (contact_user_id) REFERENCES users(id)
);

-- ========== USER LANGUAGE TABLE ==========
CREATE TABLE IF NOT EXISTS user_language (
    user_id INT PRIMARY KEY,
    lang ENUM('fr','en','ar') DEFAULT 'fr',
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- ========== ADDRESS COLUMN ==========
ALTER TABLE orders ADD COLUMN IF NOT EXISTS address VARCHAR(255) NULL;

-- ========== SAMPLE FEEDBACK DATA ==========
INSERT IGNORE INTO feedback (user_id, product_id, rating, comment) VALUES
(1, 3, 5, 'Très bon sandwich, je recommande !'),
(1, 1, 4, 'Le jus est frais, parfait pour la pause.');

