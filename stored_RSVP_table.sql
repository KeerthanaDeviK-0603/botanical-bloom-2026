CREATE DATABASE botanical_bloom;

USE botanical_bloom;

CREATE TABLE rsvps (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(100),
  lastName VARCHAR(100),
  email VARCHAR(150),
  phone VARCHAR(20),
  visitors INT,
  visitDay VARCHAR(100),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
SELECT * FROM rsvps;
