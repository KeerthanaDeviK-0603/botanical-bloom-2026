-- ============================================
-- Botanical Bloom 2026 — Database Setup
-- Run this in your MySQL client before starting
-- ============================================

-- 1. Create database
CREATE DATABASE IF NOT EXISTS botanical_bloom;
USE botanical_bloom;

-- 2. Create rsvps table
CREATE TABLE IF NOT EXISTS rsvps (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  firstName  VARCHAR(100) NOT NULL,
  lastName   VARCHAR(100),
  email      VARCHAR(255) NOT NULL,
  phone      VARCHAR(30),
  visitors   INT,
  visitDay   VARCHAR(80),
  createdAt  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
