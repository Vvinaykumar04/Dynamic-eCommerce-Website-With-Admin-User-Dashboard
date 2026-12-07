-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 07, 2026 at 12:49 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dynamic_website`
--

-- --------------------------------------------------------

--
-- Table structure for table `about_content`
--

CREATE TABLE `about_content` (
  `id` int(11) NOT NULL,
  `hero_title` varchar(255) NOT NULL,
  `hero_subtitle` text NOT NULL,
  `hero_image` varchar(500) DEFAULT NULL,
  `story_title` varchar(250) NOT NULL,
  `story_description` text NOT NULL,
  `story_image` varchar(500) DEFAULT NULL,
  `mission_title` varchar(255) NOT NULL,
  `mission_description` text NOT NULL,
  `vision_title` varchar(255) NOT NULL,
  `vision_description` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_content`
--

INSERT INTO `about_content` (`id`, `hero_title`, `hero_subtitle`, `hero_image`, `story_title`, `story_description`, `story_image`, `mission_title`, `mission_description`, `vision_title`, `vision_description`, `created_at`, `updated_at`) VALUES
(1, 'Elegance in Every Carry', 'Discover timeless handbags crafted to complement your style, confidence, and everyday journey.', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=80', 'Our Story', 'We believe a handbag is more than an accessory. It is a reflection of your personality, your lifestyle, and the moments that make your journey unique. Our collection brings together timeless elegance, thoughtful design, and everyday functionality to create bags you will love carrying every day.', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80', 'Our Mission', 'Our mission is to bring beautiful, practical, and thoughtfully designed handbags to women who appreciate style, comfort, and quality. We aim to make every purchase feel special and every bag a part of your everyday story.', 'Our Vision', 'Our vision is to become a trusted destination for women who love timeless fashion, meaningful design, and handbags that effortlessly blend beauty with functionality.', '2026-11-25 04:55:00', '2026-11-25 04:55:00');

-- --------------------------------------------------------

--
-- Table structure for table `about_sections`
--

CREATE TABLE `about_sections` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_sections`
--

INSERT INTO `about_sections` (`id`, `title`, `description`, `image`, `sort_order`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Timeless Design', 'Discover designs that blend modern trends with timeless elegance, helping you create a style that lasts beyond seasons.', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80', 1, 'active', '2026-11-25 04:55:17', '2026-11-25 04:55:17'),
(2, 'Quality & Craftsmanship', 'Every detail matters. We focus on thoughtful designs, beautiful finishes, and quality that makes your bag feel special.', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80', 2, 'active', '2026-11-25 04:55:17', '2026-11-25 04:55:17'),
(3, 'Made for Everyday', 'From workdays to weekend outings, our bags are designed to complement your lifestyle with style and functionality.', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80', 3, 'active', '2026-11-25 04:55:17', '2026-11-25 04:55:17');

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(120) NOT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Tote Bags', 'tote-bags', 'active', '2026-11-23 10:49:56', '2026-11-23 10:49:56'),
(2, 'Shoulder Bags', 'shoulder-bags', 'active', '2026-11-23 10:49:56', '2026-11-23 10:49:56'),
(3, 'Crossbody Bags', 'crossbody-bags', 'active', '2026-11-23 10:49:56', '2026-11-23 10:49:56'),
(4, 'Clutch Bags', 'clutch-bags', 'active', '2026-11-23 10:49:56', '2026-11-23 10:49:56'),
(5, 'Handbags', 'handbags', 'active', '2026-11-23 10:49:56', '2026-11-23 10:49:56'),
(6, 'Backpacks', 'backpacks', 'active', '2026-11-23 10:49:56', '2026-11-23 10:49:56');

-- --------------------------------------------------------

--
-- Table structure for table `contact_content`
--

CREATE TABLE `contact_content` (
  `id` int(11) NOT NULL,
  `heading` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `address` text NOT NULL,
  `image_url` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_content`
--

INSERT INTO `contact_content` (`id`, `heading`, `description`, `email`, `phone`, `address`, `image_url`, `created_at`, `updated_at`) VALUES
(1, 'Get In Touch', 'Have a question or want to work with us? We\'d love to hear from you. Fill out the form or contact us using the details below.', 'info@example.com', '+91 98765 43210', '123 Business Street, New Delhi, India', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72', '2026-11-19 07:44:07', '2026-11-19 10:13:13');

-- --------------------------------------------------------

--
-- Table structure for table `contact_messages`
--

CREATE TABLE `contact_messages` (
  `id` int(11) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `subject` varchar(255) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` enum('new','read','replied') DEFAULT 'new'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contact_messages`
--

INSERT INTO `contact_messages` (`id`, `name`, `email`, `phone`, `subject`, `message`, `created_at`, `status`) VALUES
(1, 'Vinay Kumar', 'targetuser7890@gmail.com', '9525401610', 'Test Message', 'Test message', '2026-11-20 11:36:37', 'new'),
(2, 'Santosh Kumar', 'santost@gmail.com', '9525401610', 'Test Message', 'Test Message', '2026-11-23 10:08:08', 'new');

-- --------------------------------------------------------

--
-- Table structure for table `home_benefits`
--

CREATE TABLE `home_benefits` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `icon` varchar(100) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_benefits`
--

INSERT INTO `home_benefits` (`id`, `title`, `description`, `icon`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Timeless Design', 'Styles that stay beautiful beyond seasons, blending classic elegance with modern aesthetics.', '✧', 1, 1, '2026-11-30 09:39:29', '2026-11-30 09:39:29'),
(2, 'Quality Craftsmanship', 'Thoughtfully designed with attention to detail and crafted for everyday elegance.', '◇', 2, 1, '2026-11-30 09:39:29', '2026-11-30 09:39:29'),
(3, 'Made for You', 'Discover pieces that express your individuality and make every moment uniquely yours.', '♡', 3, 1, '2026-11-30 09:39:29', '2026-11-30 09:39:29');

-- --------------------------------------------------------

--
-- Table structure for table `home_content`
--

CREATE TABLE `home_content` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_content`
--

INSERT INTO `home_content` (`id`, `title`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Carry Elegance. Carry Your Style.', 'Discover beautiful handbags designed for every moment. Explore timeless styles, everyday essentials, and statement pieces that define your elegance.', '2026-11-18 10:53:51', '2026-11-26 05:28:52');

-- --------------------------------------------------------

--
-- Table structure for table `home_editorial_cards`
--

CREATE TABLE `home_editorial_cards` (
  `id` int(11) NOT NULL,
  `tag` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `button_text` varchar(255) DEFAULT NULL,
  `image_url` text DEFAULT NULL,
  `button_link` varchar(255) DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_editorial_cards`
--

INSERT INTO `home_editorial_cards` (`id`, `tag`, `title`, `button_text`, `image_url`, `button_link`, `sort_order`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'TIMELESS COLLECTION', 'Classic Elegance', 'EXPLORE COLLECTION', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85', '/products', 1, 1, '2026-11-30 09:38:48', '2026-11-30 09:38:48'),
(2, 'NEW ARRIVALS', 'Modern Sophistication', 'DISCOVER MORE', 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85', '/products', 2, 1, '2026-11-30 09:38:48', '2026-11-30 09:38:48'),
(3, 'EVERYDAY LUXURY', 'Made to Impress', 'SHOP COLLECTION', 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=85', '/products', 3, 1, '2026-11-30 09:38:48', '2026-11-30 09:38:48'),
(4, 'EXCLUSIVE EDITION', 'Luxury Redefined', 'VIEW COLLECTION', 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1000&q=85', '/products', 4, 1, '2026-11-30 09:38:48', '2026-11-30 09:38:48');

-- --------------------------------------------------------

--
-- Table structure for table `home_featured_products`
--

CREATE TABLE `home_featured_products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `category` varchar(255) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `image_url` text DEFAULT NULL,
  `sort_order` int(11) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `home_hero`
--

CREATE TABLE `home_hero` (
  `id` int(11) NOT NULL,
  `tag` varchar(255) DEFAULT NULL,
  `title` varchar(500) NOT NULL,
  `description` text DEFAULT NULL,
  `image_url` text DEFAULT NULL,
  `button_text` varchar(100) DEFAULT NULL,
  `button_link` varchar(255) DEFAULT NULL,
  `bottom_left_text` varchar(255) DEFAULT NULL,
  `bottom_right_text` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_hero`
--

INSERT INTO `home_hero` (`id`, `tag`, `title`, `description`, `image_url`, `button_text`, `button_link`, `bottom_left_text`, `bottom_right_text`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'TIMELESS LUXURY', 'Carry Elegance. Carry Your Style.', 'Discover beautifully crafted bags that complement your style and accompany you through every moment.', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1920&q=90', 'SHOP COLLECTION', '/products', 'ÉLAN COLLECTION', 'TIMELESS. ELEGANT. YOU.', 1, '2026-11-30 06:11:36', '2026-11-30 06:11:36');

-- --------------------------------------------------------

--
-- Table structure for table `home_sections`
--

CREATE TABLE `home_sections` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `link` varchar(255) NOT NULL,
  `sort_order` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_sections`
--

INSERT INTO `home_sections` (`id`, `title`, `description`, `link`, `sort_order`, `created_at`, `updated_at`) VALUES
(1, 'About Us', 'Learn more about our company and our journey.', '/about', 1, '2026-11-18 07:03:30', '2026-11-18 10:21:28'),
(2, 'Our Services', 'Discover the professional services and solutions we offer to our customers.', '/services', 2, '2026-11-18 07:03:30', '2026-11-18 07:03:30'),
(3, 'Contact Us', 'We would love to hear from you.', '/contact', 3, '2026-11-18 07:03:30', '2026-11-18 07:03:30');

-- --------------------------------------------------------

--
-- Table structure for table `home_story_banner`
--

CREATE TABLE `home_story_banner` (
  `id` int(11) NOT NULL,
  `tag` varchar(255) DEFAULT NULL,
  `title` varchar(500) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image_url` text DEFAULT NULL,
  `button_text` varchar(255) DEFAULT NULL,
  `button_link` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `home_story_banner`
--

INSERT INTO `home_story_banner` (`id`, `tag`, `title`, `description`, `image_url`, `button_text`, `button_link`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'THE ART OF ELEGANCE', 'Style is not just what you wear. It\'s how you carry it.', 'Discover the story behind ÉLAN and our passion for timeless elegance.', 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1920&q=90', 'DISCOVER OUR STORY', '/about', 1, '2026-11-30 09:40:20', '2026-11-30 09:40:20');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(280) NOT NULL,
  `description` varchar(500) NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `discount_price` decimal(10,2) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_featured` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `category_id`, `name`, `slug`, `description`, `image`, `price`, `discount_price`, `status`, `created_at`, `updated_at`, `is_featured`) VALUES
(1, 1, 'Classic Tote Bag', 'classic-tote-bag', 'Elegant everyday tote bag with spacious storage.', 'https://placehold.co/600x400?text=Tote+Bag', 2499.00, 1999.00, 'active', '2026-11-23 10:50:07', '2026-12-01 08:25:18', 1),
(2, 2, 'Elegant Shoulder Bag', 'elegant-shoulder-bag', 'Stylish shoulder bag for everyday fashion.', 'https://placehold.co/600x400?text=Shoulder+Bag', 1999.00, 1499.00, 'active', '2026-11-23 10:50:07', '2026-12-01 08:25:27', 1),
(3, 3, 'Leather Crossbody Bag', 'leather-crossbody-bag', 'Compact crossbody bag with a modern design.', 'https://placehold.co/600x400?text=Crossbody+Bag', 1799.00, 1399.00, 'active', '2026-11-23 10:50:07', '2026-12-01 08:25:33', 1),
(4, 4, 'Party Clutch', 'party-clutch', 'Beautiful clutch for parties and special occasions.', 'https://placehold.co/600x400?text=Party+Clutch', 1499.00, 999.00, 'active', '2026-11-23 10:50:07', '2026-12-01 08:25:38', 1),
(5, 5, 'Premium Handbag', 'premium-handbag', 'Premium handbag with an elegant finish.', 'https://placehold.co/600x400?text=Handbag', 2999.00, 2499.00, 'active', '2026-11-23 10:50:07', '2026-11-23 10:50:07', 0),
(6, 6, 'Stylish Backpack', 'stylish-backpack', 'Fashionable backpack for daily use and travel.', 'https://placehold.co/600x400?text=Backpack', 2199.00, 1699.00, 'active', '2026-11-23 10:50:07', '2026-11-23 10:50:07', 0);

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--

CREATE TABLE `product_images` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `image` varchar(500) NOT NULL,
  `is_primary` tinyint(1) DEFAULT 0,
  `sort_order` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `product_images`
--

INSERT INTO `product_images` (`id`, `product_id`, `image`, `is_primary`, `sort_order`, `created_at`) VALUES
(1, 1, 'https://placehold.co/600x400?text=Tote+Bag', 1, 1, '2026-12-07 10:13:48'),
(2, 1, 'https://placehold.co/600x400?text=Tote+Bag', 0, 2, '2026-12-07 10:13:48'),
(3, 1, 'https://placehold.co/600x400?text=Tote+Bag', 0, 3, '2026-12-07 10:13:48'),
(4, 1, 'https://placehold.co/600x400?text=Tote+Bag', 0, 4, '2026-12-07 10:13:48'),
(5, 1, 'https://placehold.co/600x400?text=Tote+Bag', 0, 5, '2026-12-07 10:13:48'),
(6, 1, 'https://placehold.co/600x400?text=Tote+Bag', 0, 6, '2026-12-07 10:13:48'),
(7, 2, 'https://placehold.co/600x400?text=Tote+Bag', 1, 1, '2026-12-07 10:13:48'),
(8, 2, 'https://placehold.co/600x400?text=Tote+Bag', 0, 2, '2026-12-07 10:13:48'),
(9, 2, 'https://placehold.co/600x400?text=Tote+Bag', 0, 3, '2026-12-07 10:13:48'),
(10, 2, 'https://placehold.co/600x400?text=Tote+Bag', 0, 4, '2026-12-07 10:13:48'),
(11, 2, 'https://placehold.co/600x400?text=Tote+Bag', 0, 5, '2026-12-07 10:13:48'),
(12, 2, 'https://placehold.co/600x400?text=Tote+Bag', 0, 6, '2026-12-07 10:13:48'),
(13, 3, 'https://placehold.co/600x400?text=Tote+Bag', 1, 1, '2026-12-07 10:13:48'),
(14, 3, 'https://placehold.co/600x400?text=Tote+Bag', 0, 2, '2026-12-07 10:13:48'),
(15, 3, 'https://placehold.co/600x400?text=Tote+Bag', 0, 3, '2026-12-07 10:13:48'),
(16, 3, 'https://placehold.co/600x400?text=Tote+Bag', 0, 4, '2026-12-07 10:13:48'),
(17, 3, 'https://placehold.co/600x400?text=Tote+Bag', 0, 5, '2026-12-07 10:13:48'),
(18, 3, 'https://placehold.co/600x400?text=Tote+Bag', 0, 6, '2026-12-07 10:13:48'),
(19, 4, 'https://placehold.co/600x400?text=Tote+Bag', 1, 1, '2026-12-07 10:13:48'),
(20, 4, 'https://placehold.co/600x400?text=Tote+Bag', 0, 2, '2026-12-07 10:13:48'),
(21, 4, 'https://placehold.co/600x400?text=Tote+Bag', 0, 3, '2026-12-07 10:13:48'),
(22, 4, 'https://placehold.co/600x400?text=Tote+Bag', 0, 4, '2026-12-07 10:13:48'),
(23, 4, 'https://placehold.co/600x400?text=Tote+Bag', 0, 5, '2026-12-07 10:13:48'),
(24, 4, 'https://placehold.co/600x400?text=Tote+Bag', 0, 6, '2026-12-07 10:13:48'),
(25, 5, 'https://placehold.co/600x400?text=Tote+Bag', 1, 1, '2026-12-07 10:13:48'),
(26, 5, 'https://placehold.co/600x400?text=Tote+Bag', 0, 2, '2026-12-07 10:13:48'),
(27, 5, 'https://placehold.co/600x400?text=Tote+Bag', 0, 3, '2026-12-07 10:13:48'),
(28, 5, 'https://placehold.co/600x400?text=Tote+Bag', 0, 4, '2026-12-07 10:13:48'),
(29, 5, 'https://placehold.co/600x400?text=Tote+Bag', 0, 5, '2026-12-07 10:13:48'),
(30, 5, 'https://placehold.co/600x400?text=Tote+Bag', 0, 6, '2026-12-07 10:13:48'),
(31, 6, 'https://placehold.co/600x400?text=Tote+Bag', 1, 1, '2026-12-07 10:13:48'),
(32, 6, 'https://placehold.co/600x400?text=Tote+Bag', 0, 2, '2026-12-07 10:13:48'),
(33, 6, 'https://placehold.co/600x400?text=Tote+Bag', 0, 3, '2026-12-07 10:13:48'),
(34, 6, 'https://placehold.co/600x400?text=Tote+Bag', 0, 4, '2026-12-07 10:13:48'),
(35, 6, 'https://placehold.co/600x400?text=Tote+Bag', 0, 5, '2026-12-07 10:13:48'),
(36, 6, 'https://placehold.co/600x400?text=Tote+Bag', 0, 6, '2026-12-07 10:13:48');

-- --------------------------------------------------------

--
-- Table structure for table `token_blacklist`
--

CREATE TABLE `token_blacklist` (
  `id` int(11) NOT NULL,
  `token` varchar(500) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `token_blacklist`
--

INSERT INTO `token_blacklist` (`id`, `token`, `expires_at`, `created_at`) VALUES
(1, 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJyYWh1bEBnbWFpbC5jb20iLCJpYXQiOjE3OTU3NzQzNjMsImV4cCI6MTc5NTc3Nzk2M30.HsRmGY_cFQu3m1rO8Gl4uaywnfgQinuf0yefrrG9MKk', '2026-11-27 11:12:43', '2026-11-27 10:12:57');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `created_at`) VALUES
(1, 'Rahul', 'rahul@gmail.com', '$2b$12$NE9.FIAANyxO2YfFyMzwTu77PWFeky5YMPg3Btc38uBgjVKv4Xuqq', '2026-11-26 12:27:57'),
(2, 'Rahul Kumar', 'rahul1@gmail.com', '$2b$12$78xKcemsYW5udfpodpr3q.k3wGRz.0zyMHiKL37XoIP6xMi2zUuV6', '2026-11-26 12:32:23'),
(4, 'Vinay Kumar', 'vinay1@gmail.com', '$2b$12$aNjqyAOVA5Q2i01qhvjd3ODAhewNvHeQ6RnDF2zVkN3jG43Moz0t2', '2026-11-27 10:17:28');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `about_content`
--
ALTER TABLE `about_content`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `about_sections`
--
ALTER TABLE `about_sections`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `contact_content`
--
ALTER TABLE `contact_content`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contact_messages`
--
ALTER TABLE `contact_messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_benefits`
--
ALTER TABLE `home_benefits`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_content`
--
ALTER TABLE `home_content`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_editorial_cards`
--
ALTER TABLE `home_editorial_cards`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_featured_products`
--
ALTER TABLE `home_featured_products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_hero`
--
ALTER TABLE `home_hero`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_sections`
--
ALTER TABLE `home_sections`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `home_story_banner`
--
ALTER TABLE `home_story_banner`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `fk_products_category` (`category_id`);

--
-- Indexes for table `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_product_id` (`product_id`);

--
-- Indexes for table `token_blacklist`
--
ALTER TABLE `token_blacklist`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_token` (`token`(255)),
  ADD KEY `idx_expires_at` (`expires_at`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `about_content`
--
ALTER TABLE `about_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `about_sections`
--
ALTER TABLE `about_sections`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `contact_content`
--
ALTER TABLE `contact_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `contact_messages`
--
ALTER TABLE `contact_messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `home_benefits`
--
ALTER TABLE `home_benefits`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `home_content`
--
ALTER TABLE `home_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `home_editorial_cards`
--
ALTER TABLE `home_editorial_cards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `home_featured_products`
--
ALTER TABLE `home_featured_products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `home_hero`
--
ALTER TABLE `home_hero`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `home_sections`
--
ALTER TABLE `home_sections`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `home_story_banner`
--
ALTER TABLE `home_story_banner`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT for table `token_blacklist`
--
ALTER TABLE `token_blacklist`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`);

--
-- Constraints for table `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `fk_product_images_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
