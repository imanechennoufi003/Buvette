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
