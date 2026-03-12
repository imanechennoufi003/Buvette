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
('Boissons'),
('Sandwichs'),
('Accompagnements');

INSERT INTO products (category_id, name, description, price, image_url, badge) VALUES
(1, "Jus d'orange", "Jus d'orange frais pressé", 6, "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80", "hot"),
(1, "Jus d'avocat", "Jus d'avocat frais et onctueux", 8, "https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=400&q=80", ""),
(2, "Sandwich thon", "Sandwich au thon, crudités et mayonnaise", 10, "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80", ""),
(2, "Sandwich omelette", "Sandwich omelette nature et fromage", 8, "https://images.unsplash.com/photo-1628198759083-d5d852028686?w=400&q=80", "new"),
(3, "Frites", "Portion de frites dorées", 7, "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80", ""),
(1, "Eau", "Bouteille d'eau fraîche", 2, "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?w=400&q=80", "");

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

