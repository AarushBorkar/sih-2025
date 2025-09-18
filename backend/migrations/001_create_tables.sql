-- Create database (run as root or a user with create db permission)
CREATE DATABASE IF NOT EXISTS crowdsevak;
USE crowdsevak;

-- Table: counters
CREATE TABLE IF NOT EXISTS counters (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE, -- e.g. "main_hall"
  name VARCHAR(255) NOT NULL,
  current_count INT NOT NULL DEFAULT 0,
  capacity INT NOT NULL DEFAULT 1000,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table: sos_events
CREATE TABLE IF NOT EXISTS sos_events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_name VARCHAR(255),
  phone VARCHAR(50),
  location VARCHAR(255),
  message TEXT,
  acknowledged TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: bookings
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  email VARCHAR(255),
  party_size INT DEFAULT 1,
  slot_datetime DATETIME NOT NULL,
  status ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: notifications log (for audit)
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(50),
  payload JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);