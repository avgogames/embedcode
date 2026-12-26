-- 3D Sudoku (embed/sudoku.js) on MySQL / MariaDB.
-- Run once on your database (phpMyAdmin > SQL tab > paste > Go, or: mysql -u USER -p DBNAME < sudoku-mysql.sql).
-- Works on MySQL 5.6+ and MariaDB 10.1+. PINs are stored only as bcrypt hashes made by server.js.
-- Names compare case-insensitively (the _ci collation), so "Sam" and "sam" are the same player.

CREATE TABLE IF NOT EXISTS sudoku_users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(20) NOT NULL,
  pin_hash VARCHAR(255) NOT NULL,
  fails INT NOT NULL DEFAULT 0,
  locked_until DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY sudoku_users_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS sudoku_saves (
  user_id INT UNSIGNED NOT NULL PRIMARY KEY,
  state TEXT NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT sudoku_saves_user FOREIGN KEY (user_id) REFERENCES sudoku_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE IF NOT EXISTS sudoku_times (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  diff VARCHAR(10) NOT NULL,
  seconds INT NOT NULL,
  at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY sudoku_times_user (user_id, diff),
  CONSTRAINT sudoku_times_user FOREIGN KEY (user_id) REFERENCES sudoku_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
