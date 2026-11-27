-- =====================================================
-- Base de datos: tienda (solo productos)
-- Motor: MySQL 8.0+
-- Uso: mysql -u root -p < tienda.sql
-- =====================================================

DROP DATABASE IF EXISTS tienda;
CREATE DATABASE tienda
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE tienda;

CREATE TABLE productos (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre         VARCHAR(150) NOT NULL,
  descripcion    TEXT NULL,
  categoria      VARCHAR(100) NULL,
  precio         DECIMAL(12,2) NOT NULL CHECK (precio >= 0),
  stock          INT UNSIGNED NOT NULL DEFAULT 0,
  imagen_url     VARCHAR(255) NULL,
  activo         TINYINT(1) NOT NULL DEFAULT 1,
  creado_en      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_productos_nombre (nombre),
  INDEX idx_productos_categoria (categoria)
) ENGINE=InnoDB;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  rol VARCHAR(20) NOT NULL DEFAULT "usuario"
);
INSERT INTO usuarios (email, password, rol) VALUES
  ('admin@tienda.com', '$2b$10$R83nY.PSb9.BAOZUoaUAEOS6Hx78gr4gjXUmklsm4E0kEecf.hXNG', 'admin'),
  ('user@tienda.com',  '$2b$10$rFkpFkne9pXRri15u5GbvegHUuEWXlae0sqHD8nG/o/w/jY0eYXXS', 'usuario');
INSERT INTO productos (nombre, descripcion, categoria, precio, stock) VALUES
  ('Audífonos Bluetooth', 'Audífonos inalámbricos con cancelación de ruido', 'Electrónica', 189900.00, 50),
  ('Cargador USB-C 30W', 'Cargador rápido compacto', 'Electrónica', 59900.00, 120),
  ('Mouse inalámbrico', 'Mouse ergonómico 2.4GHz', 'Electrónica', 45000.00, 80),
  ('Lámpara de escritorio LED', 'Lámpara regulable con 3 modos de luz', 'Hogar', 79900.00, 40),
  ('Juego de sábanas queen', 'Algodón 200 hilos', 'Hogar', 129900.00, 25),
  ('Camiseta básica algodón', 'Camiseta unisex talla M', 'Ropa', 35000.00, 200),
  ('Jean clásico', 'Jean azul corte recto', 'Ropa', 109900.00, 70),
  ('Balón de fútbol N.5', 'Balón oficial para cancha', 'Deportes', 89900.00, 60),
  ('Termo deportivo 750ml', 'Acero inoxidable', 'Deportes', 49900.00, 90);
