CREATE DATABASE IF NOT EXISTS new_villa_platane
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE new_villa_platane;

#USERS ADMIN

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id CHAR(36) NOT NULL UNIQUE,

    email VARCHAR(191) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,

    first_name VARCHAR(100) NULL,
    last_name VARCHAR(100) NULL,

    role VARCHAR(50) NOT NULL DEFAULT 'admin',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    last_login_at DATETIME NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);


#RESERVATIONS
CREATE TABLE reservations (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id CHAR(36) NOT NULL UNIQUE,

    start_date DATE NOT NULL,
    end_date DATE NOT NULL,

    guest_first_name VARCHAR(100) NULL,
    guest_last_name VARCHAR(100) NULL,
    guest_email VARCHAR(191) NULL,
    guest_phone VARCHAR(50) NULL,

    adults SMALLINT UNSIGNED NULL,
    children SMALLINT UNSIGNED NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'confirmed',

    source VARCHAR(30) NOT NULL DEFAULT 'admin',

    currency CHAR(3) NULL,
    accommodation_amount DECIMAL(10,2) NULL,
    tourist_tax_amount DECIMAL(10,2) NULL,
    extra_amount DECIMAL(10,2) NULL,
    total_amount DECIMAL(10,2) NULL,

    notes TEXT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_reservations_dates (start_date, end_date),
    INDEX idx_reservations_status (status)
);


#RESERVATIONS 
CREATE TABLE availability_blocks (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    start_date DATE NOT NULL,
    end_date DATE NOT NULL,

    label VARCHAR(191) NULL,
    notes TEXT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_availability_blocks_dates (start_date, end_date)
);

#PAYMENTS
CREATE TABLE payments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id CHAR(36) NOT NULL UNIQUE,

    reservation_id BIGINT UNSIGNED NOT NULL,

    provider VARCHAR(30) NULL,
    provider_payment_id VARCHAR(191) NULL,

    payment_type VARCHAR(30) NOT NULL DEFAULT 'full',

    status VARCHAR(30) NOT NULL DEFAULT 'pending',

    currency CHAR(3) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,

    paid_at DATETIME NULL,
    refunded_at DATETIME NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_payments_reservation
        FOREIGN KEY (reservation_id)
        REFERENCES reservations(id)
        ON DELETE CASCADE,

    INDEX idx_payments_reservation (reservation_id),
    INDEX idx_payments_provider_id (provider_payment_id)
);

#PRICING PERIODS
CREATE TABLE pricing_periods (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    title_fr VARCHAR(255) NOT NULL,
    title_en VARCHAR(255) NOT NULL,

    start_date DATE NULL,
    end_date DATE NULL,

    base_guests SMALLINT UNSIGNED NULL,
    max_guests SMALLINT UNSIGNED NULL,

    extra_guest_fee_eur DECIMAL(10,2) NULL,
    extra_guest_fee_gbp DECIMAL(10,2) NULL,

    active BOOLEAN NOT NULL DEFAULT TRUE,

    sort_order INT NOT NULL DEFAULT 0,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);


#PRICING RATES
CREATE TABLE pricing_rates (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    pricing_period_id BIGINT UNSIGNED NOT NULL,

    nights SMALLINT UNSIGNED NOT NULL,

    amount_eur DECIMAL(10,2) NULL,
    amount_gbp DECIMAL(10,2) NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_pricing_rates_period
        FOREIGN KEY (pricing_period_id)
        REFERENCES pricing_periods(id)
        ON DELETE CASCADE,

    UNIQUE KEY uk_pricing_period_nights (
        pricing_period_id,
        nights
    )
);

#REVIEWS
CREATE TABLE reviews (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    public_id CHAR(36) NOT NULL UNIQUE,

    name VARCHAR(191) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,

    language CHAR(2) NULL,

    visible BOOLEAN NOT NULL DEFAULT FALSE,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_reviews_visible (visible)
);


#SITE SETTINGS
CREATE TABLE site_settings (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    setting_key VARCHAR(100) NOT NULL UNIQUE,

    value_fr TEXT NULL,
    value_en TEXT NULL,

    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);