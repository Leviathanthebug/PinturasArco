-- Crear base de datos
CREATE DATABASE IF NOT EXISTS sistema_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sistema_erp;

-- Tabla usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol VARCHAR(50) DEFAULT 'vendedor',
  activo BOOLEAN DEFAULT TRUE
);

-- Tabla clientes
CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(20),
  email VARCHAR(100),
  direccion TEXT,
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla productos
CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(50) UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio_compra DECIMAL(10,2) DEFAULT 0,
  precio_venta DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  stock_minimo INT DEFAULT 5,
  categoria VARCHAR(50),
  activo BOOLEAN DEFAULT TRUE
);

-- Tabla ventas
CREATE TABLE IF NOT EXISTS ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  total DECIMAL(10,2) DEFAULT 0,
  estado VARCHAR(30) DEFAULT 'completada',
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabla detalle_ventas
CREATE TABLE IF NOT EXISTS detalle_ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  venta_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (venta_id) REFERENCES ventas(id),
  FOREIGN KEY (producto_id) REFERENCES productos(id)
);

-- Datos de ejemplo
INSERT INTO clientes (nombre, telefono, email) VALUES
  ('Juan Pérez', '9999-0001', 'juan@ejemplo.com'),
  ('María García', '9999-0002', 'maria@ejemplo.com'),
  ('Empresa ABC', '2222-3333', 'contacto@abc.com');

INSERT INTO productos (codigo, nombre, precio_compra, precio_venta, stock, stock_minimo, categoria) VALUES
  ('PRD-001', 'Producto A', 50.00, 100.00, 20, 5, 'General'),
  ('PRD-002', 'Producto B', 25.00, 55.00, 3, 5, 'General'),
  ('PRD-003', 'Producto C', 80.00, 150.00, 0, 5, 'Premium');
