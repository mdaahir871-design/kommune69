CREATE DATABASE kommune69;
USE kommune69;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    brukernavn VARCHAR(50) UNIQUE NOT NULL,
    passord VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    department VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    severity INT NOT NULL,
    status VARCHAR(50) DEFAULT 'Åpen',
    assigned_to INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (assigned_to)
    REFERENCES users(user_id)
    ON DELETE SET NULL
);

CREATE TABLE logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    event_id INT,
    action_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (event_id)
    REFERENCES events(event_id)
    ON DELETE CASCADE
);