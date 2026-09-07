-- Mock Database Schema triggering Area 1 Blast Radius Alerts
CREATE TABLE user_credentials (
    user_id INT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_signatures (
    signature_id INT PRIMARY KEY,
    user_id INT,
    pubkey VARCHAR(255) NOT NULL,
    sig VARCHAR(512) NOT NULL,
    KEY idx_sig (sig)
);
