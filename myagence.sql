-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 05, 2025 at 12:30 PM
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
-- Database: `myagence`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `username`, `password`) VALUES
(1, 'Ahmed', '1234567890'),
(2, 'admin1', '$2y$12$mTXVQrKBpKKZYchdr.jjNuxOw9ul9N4ytvi8qHMJkZpDsAcUv3z..');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cars`
--

CREATE TABLE `cars` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `img` varchar(255) NOT NULL,
  `brand` varchar(255) NOT NULL,
  `model` varchar(255) NOT NULL,
  `fuel_type` varchar(255) NOT NULL,
  `price` float NOT NULL,
  `available` tinyint(1) NOT NULL,
  `rating` int(255) NOT NULL,
  `speed` varchar(255) NOT NULL,
  `gps` varchar(255) NOT NULL,
  `seatType` varchar(255) NOT NULL,
  `carName` varchar(255) NOT NULL,
  `automatic` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `is_for_rent` tinyint(1) NOT NULL DEFAULT 1,
  `is_for_sale` tinyint(1) NOT NULL DEFAULT 1,
  `status` varchar(255) NOT NULL DEFAULT 'available'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cars`
--

INSERT INTO `cars` (`id`, `img`, `brand`, `model`, `fuel_type`, `price`, `available`, `rating`, `speed`, `gps`, `seatType`, `carName`, `automatic`, `description`, `is_for_rent`, `is_for_sale`, `status`) VALUES
(20, 'e1214aa0-a45a-441a-95f3-4b36f74dc327.png', 'BMW', '2020', 'gas', 600, 0, 90, '70Kmpl', 'GPS Navigation', 'Heated Seats', 'BMW X5', '0', 'Le BMW X5 est un SUV de luxe alliant puissance, confort et technologie avancée. Avec son design imposant et dynamique, il offre une conduite sportive grâce à ses motorisations performantes, tout en garantissant une grande maniabilité et une excellente tenue de route. Son intérieur spacieux et raffiné est équipé des dernières innovations en matière de connectivité, de sécurité et de confort, faisant du X5 un véhicule polyvalent idéal pour les trajets urbains comme pour les aventures tout-terrain. C’est un choix privilégié pour ceux qui recherchent un équilibre entre luxe, performance et fonctionnalité.', 1, 0, 'available'),
(28, 'f3f3df67-c89a-4179-9f48-574070489060.png', 'Mercedes', '2022', 'diesel', 70000, 1, 100, '70Kmpl', 'GPS Navigation', 'Heated Seats', 'Mercedes Benz', '0', 'Mercedes-Benz est une marque automobile allemande synonyme de luxe, de performance et d’innovation. Connue pour son élégance raffinée et ses technologies avancées, une voiture Mercedes-Benz offre une expérience de conduite exceptionnelle, alliant confort, sécurité et puissance.', 0, 1, 'available'),
(30, 'c7df0d3f-485e-46c3-890f-7527e804b027.png', 'Mercedes', '2022', 'gas', 80000, 1, 100, '70Kmpl', 'GPS Navigation', 'Heated Seats', 'Mercedes Class C', '0', 'La Mercedes Classe C est une berline compacte de luxe qui allie élégance, performance et technologies innovantes. Avec son design sportif et sophistiqué, elle offre une expérience de conduite dynamique tout en garantissant un confort optimal grâce à son intérieur raffiné et ses équipements high-tech. Dotée de moteurs puissants et efficaces, la Classe C est également équipée des dernières avancées en matière de sécurité et d’assistance à la conduite, faisant d’elle un choix privilégié pour les conducteurs exigeants à la recherche de prestige et de fiabilité.', 0, 1, 'available'),
(31, '9b408fed-cbcc-4c58-a554-a237d40715d5.png', 'Toyota', '2021', 'diesel', 400, 1, 100, '60Kmpl', 'GPS Navigation', 'Heated Seats', 'Camry', '0', 'La Toyota Camry est une berline élégante et fiable, reconnue pour son confort, sa performance équilibrée et sa technologie avancée. Avec un design moderne et aérodynamique, elle offre une conduite fluide et sécurisée grâce à ses nombreuses options de motorisation, incluant des versions hybrides économiques. L’intérieur spacieux est doté de finitions soignées et d’équipements connectés, assurant un grand confort pour le conducteur et les passagers. La Camry est également réputée pour sa robustesse et sa faible consommation, en faisant un choix idéal pour ceux qui recherchent une voiture pratique, durable et agréable au quotidien.', 1, 0, 'available'),
(32, 'd8222561-513b-403d-b982-46b59d42aad8.png', 'Toyota', '2021', 'gas', 400, 1, 100, '60Kmpl', 'GPS Navigation', 'Heated Seats', 'Camry', 'automatique', 'La Toyota Camry est une berline élégante et fiable, reconnue pour son confort, sa performance équilibrée et sa technologie avancée. Avec un design moderne et aérodynamique, elle offre une conduite fluide et sécurisée grâce à ses nombreuses options de motorisation, incluant des versions hybrides économiques. L’intérieur spacieux est doté de finitions soignées et d’équipements connectés, assurant un grand confort pour le conducteur et les passagers. La Camry est également réputée pour sa robustesse et sa faible consommation, en faisant un choix idéal pour ceux qui recherchent une voiture pratique, durable et agréable au quotidien.', 1, 0, 'available'),
(33, '602692ec-4ea6-4421-bd77-d2ee13f1c7dc.png', 'Mercedes', '2024', 'gas', 700, 1, 100, '70Kmpl', 'GPS Navigation', 'Heated Seats', 'Mercedes Benz', '0', 'Mercedes-Benz est une marque automobile allemande emblématique, synonyme de luxe, d’innovation et de performance. Reconnue pour ses véhicules haut de gamme, elle allie un design raffiné à une technologie de pointe, offrant un confort exceptionnel et une expérience de conduite incomparable. Que ce soit pour ses berlines élégantes, ses SUV robustes ou ses voitures de sport sophistiquées, Mercedes-Benz incarne le prestige et la fiabilité, tout en intégrant des avancées en matière de sécurité et d’efficacité énergétique.', 1, 0, 'available'),
(34, 'e5806b6c-3de5-41f8-9246-cc8d5b5c1034.png', 'Mercedes', '2024', 'gas', 800, 1, 100, '70Kmpl', 'GPS Navigation', 'Heated Seats', 'Class C', 'automatique', 'Mercedes-Benz est une marque automobile allemande emblématique, synonyme de luxe, d’innovation et de performance. Reconnue pour ses véhicules haut de gamme, elle allie un design raffiné à une technologie de pointe, offrant un confort exceptionnel et une expérience de conduite incomparable. Que ce soit pour ses berlines élégantes, ses SUV robustes ou ses voitures de sport sophistiquées, Mercedes-Benz incarne le prestige et la fiabilité, tout en intégrant des avancées en matière de sécurité et d’efficacité énergétique.', 1, 0, 'available'),
(35, '50cdc968-c28c-47a0-a880-176697406600.png', 'Toyota', '2021', 'gas', 50000, 1, 80, '50Kmpl', 'GPS Navigation', 'Heated Seats', 'Camry', 'automatique', 'La Toyota Camry est une berline élégante et fiable, reconnue pour son confort, sa performance équilibrée et sa technologie avancée. Avec un design moderne et aérodynamique, elle offre une conduite fluide et sécurisée grâce à ses nombreuses options de motorisation, incluant des versions hybrides économiques. L’intérieur spacieux est doté de finitions soignées et d’équipements connectés, assurant un grand confort pour le conducteur et les passagers. La Camry est également réputée pour sa robustesse et sa faible consommation, en faisant un choix idéal pour ceux qui recherchent une voiture pratique, durable et agréable au quotidien.', 0, 1, 'available'),
(37, '22cc8eab-2127-4966-9ae7-320ef37d5a4c.png', 'BMW', '2022', 'gas', 90000, 1, 5, '50Kmpl', 'GPS Navigation', 'Heated Seats', 'X5', 'automatique', 'BMW (Bayerische Motoren Werke) est une marque automobile allemande célèbre pour ses voitures sportives et luxueuses. Synonyme de performance, de dynamisme et d’innovation, BMW conçoit des véhicules alliant un design élégant à une technologie avancée. Que ce soit pour ses berlines, ses coupés ou ses SUV, la marque met l’accent sur le plaisir de conduite, avec des moteurs puissants et une maniabilité précise. BMW est également reconnue pour ses innovations en matière de sécurité, de connectivité et d’efficience énergétique.', 0, 1, 'available'),
(39, '4a8ba6e7-c30f-41db-8107-fa6980004253.png', 'Toyota', 'Model 3', 'gas', 2888, 1, 2666, '70Kmpl', 'GPS Navigation', 'Heated Seats', 'toyoya c2', 'automatique', 'yyyy', 0, 0, 'available');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2025_05_05_191001_add_timestamps_to_users_table', 1),
(5, '2025_05_06_134859_admin', 1),
(6, '2025_05_06_141838_create_personal_access_tokens_table', 1),
(7, '2025_05_07_165633_cars', 1),
(9, '2025_05_11_224657_rentals', 2),
(10, '2025_05_15_172232_add_slug_to_cars_table', 3),
(11, '2025_05_17_092020_sells', 3),
(12, '2025_05_19_074412_add_is_for_rent_and_is_for_sale_to_cars_table', 4),
(13, '2025_05_19_080429_add_rent_and_sale_columns_to_cars_table', 5),
(14, '2025_05_19_105116_sells', 6),
(15, '2025_05_19_110308_add_status_to_cars_table', 7),
(16, '2025_05_19_111426_add_status_to_cars_table', 8),
(17, '2025_05_22_082035_add_paid_amount_to_rentals_table', 9),
(18, '2025_06_13_135318_create_password_reset_tokens_table', 10),
(19, '2025_06_13_140058_create_password_resets_table', 11),
(20, '2025_06_13_000000_create_password_resets_table', 12),
(21, '2025_06_20_125657_create_pending_payments_table', 13);

-- --------------------------------------------------------

--
-- Table structure for table `password_resets`
--

CREATE TABLE `password_resets` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `password_resets`
--

INSERT INTO `password_resets` (`email`, `token`, `created_at`) VALUES
('hmish.idmachiche@gmail.com', '$2y$12$Wpr/zMWK8hS0XNGZyn/ViOFQ2N43yqA8DVUfnDvhfHT5V55l/BT5a', '2025-07-04 18:07:59');

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pending_payments`
--

CREATE TABLE `pending_payments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `item_id` bigint(20) UNSIGNED NOT NULL,
  `type` enum('rent','sell') NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `status` varchar(20) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pending_payments`
--

INSERT INTO `pending_payments` (`id`, `user_id`, `item_id`, `type`, `price`, `status`, `created_at`, `updated_at`) VALUES
(1, 3, 45, 'rent', 1000.00, 'approved', '2025-06-20 12:38:05', '2025-06-20 12:50:38'),
(2, 3, 45, 'rent', 2.00, 'approved', '2025-06-20 12:51:10', '2025-06-20 12:51:31'),
(3, 3, 37, 'rent', 4.00, 'rejected', '2025-06-20 12:51:52', '2025-06-20 12:54:09'),
(4, 3, 45, 'rent', 1000.00, 'approved', '2025-06-20 13:05:32', '2025-06-20 13:10:56'),
(5, 3, 37, 'rent', 1000.00, 'approved', '2025-06-20 13:10:39', '2025-06-20 13:11:01'),
(6, 3, 37, 'rent', 100.00, 'approved', '2025-06-20 13:11:47', '2025-06-20 13:11:58'),
(7, 3, 41, 'rent', 70000.00, 'approved', '2025-06-20 14:11:11', '2025-06-20 14:11:30'),
(8, 3, 40, 'rent', 50000.00, 'approved', '2025-06-20 14:13:19', '2025-06-20 14:18:35'),
(9, 3, 40, 'rent', 60000.00, 'approved', '2025-06-20 14:22:49', '2025-06-20 14:23:11'),
(10, 3, 41, 'sell', 70000.00, 'approved', '2025-06-20 14:34:11', '2025-06-20 14:34:39'),
(11, 3, 37, 'rent', 1800.00, 'approved', '2025-06-20 14:51:08', '2025-06-20 14:51:20'),
(12, 3, 37, 'rent', 3000.00, 'approved', '2025-06-20 14:54:45', '2025-06-20 14:55:23'),
(13, 3, 40, 'sell', 70000.00, 'rejected', '2025-06-20 14:55:01', '2025-06-20 14:55:31'),
(14, 3, 40, 'sell', 7000.00, 'approved', '2025-06-20 14:56:02', '2025-06-20 15:00:28'),
(15, 3, 37, 'rent', 2000.00, 'approved', '2025-06-20 15:00:12', '2025-06-20 15:00:32'),
(16, 3, 37, 'rent', 8000.00, 'approved', '2025-06-20 15:05:34', '2025-06-20 15:06:02'),
(17, 3, 37, 'rent', 1700.00, 'approved', '2025-06-20 15:16:15', '2025-06-22 12:53:30'),
(18, 3, 40, 'sell', 65000.00, 'approved', '2025-06-20 15:16:34', '2025-06-20 15:16:49'),
(19, 3, 40, 'sell', 65000.00, 'approved', '2025-06-20 15:17:18', '2025-06-20 15:17:34'),
(20, 3, 49, 'rent', 500.00, 'approved', '2025-06-21 12:59:14', '2025-06-21 12:59:49'),
(21, 3, 40, 'sell', 65000.00, 'approved', '2025-06-22 12:51:54', '2025-06-25 22:44:43'),
(22, 3, 50, 'rent', 800.00, 'approved', '2025-06-25 13:42:00', '2025-06-25 13:48:27'),
(23, 3, 51, 'rent', 900.00, 'approved', '2025-06-25 14:45:38', '2025-06-25 22:44:38'),
(24, 3, 53, 'rent', 1200.00, 'rejected', '2025-06-25 22:36:28', '2025-06-25 22:44:47'),
(25, 3, 54, 'rent', 700.00, 'approved', '2025-06-25 23:13:19', '2025-06-25 23:15:01'),
(26, 3, 55, 'rent', 1000.00, 'approved', '2025-06-26 10:29:54', '2025-06-26 10:33:00');

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\Admin', 2, 'myapptoken', '4062e369b09f749c8fcadeca88e2ddf9536de2c64bf8e90abdf00ac8f578df59', '[\"*\"]', NULL, NULL, '2025-05-07 16:43:26', '2025-05-07 16:43:26'),
(2, 'App\\Models\\Admin', 2, 'myapptoken', 'e0383be7d15931e426b93e90e3a5421e0606dacb18d4d83f4971e7efc7dcb53f', '[\"*\"]', NULL, NULL, '2025-05-09 14:07:17', '2025-05-09 14:07:17'),
(3, 'App\\Models\\Admin', 2, 'myapptoken', '237791d49f65a1fd2ea0dc1a052aef9821fa8a0b905903af405bbdc7bc91a3e3', '[\"*\"]', NULL, NULL, '2025-05-09 14:07:19', '2025-05-09 14:07:19'),
(4, 'App\\Models\\Admin', 2, 'myapptoken', '986517115b435ef9e6d64008007d9e78b9e14ff3b8693024a87ce0ce6bdef7d4', '[\"*\"]', NULL, NULL, '2025-05-09 16:10:04', '2025-05-09 16:10:04'),
(5, 'App\\Models\\Admin', 2, 'myapptoken', '1a625258fc1bcf28052d1dd8f5906958a3e5ee7e50085d0139e8fa2035f6883f', '[\"*\"]', NULL, NULL, '2025-05-09 16:24:54', '2025-05-09 16:24:54'),
(6, 'App\\Models\\Admin', 2, 'myapptoken', '8989b3fa4172a0218de0a1277f7e2e6f0125e0d3446ba94a1e3194e6a55fc5bb', '[\"*\"]', NULL, NULL, '2025-05-09 17:01:47', '2025-05-09 17:01:47'),
(7, 'App\\Models\\Admin', 2, 'myapptoken', '73d6a30ec60a638de09f889fdeb9827ffd069ef1846c66f6cf91258a2b5c2b49', '[\"*\"]', NULL, NULL, '2025-05-09 17:20:11', '2025-05-09 17:20:11'),
(8, 'App\\Models\\Admin', 2, 'myapptoken', 'a874de6e1988896af08efc4ad80e3b24ba94c9091a8e249eb9f343ccf56526ec', '[\"*\"]', NULL, NULL, '2025-05-09 17:30:48', '2025-05-09 17:30:48'),
(9, 'App\\Models\\Admin', 2, 'myapptoken', 'aa6ce9a0d8e281f2d96b3b4814475024431eb8d23d47b8f17d0c195f77f99d12', '[\"*\"]', NULL, NULL, '2025-05-09 18:15:26', '2025-05-09 18:15:26'),
(10, 'App\\Models\\Admin', 2, 'myapptoken', '7aeee0aa7861106703bfe59ab17dba41e4c7f119430036d68fdd18598f06cfe5', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:21', '2025-05-10 14:22:21'),
(11, 'App\\Models\\Admin', 2, 'myapptoken', '52ce50ec0dae94dcf69abdf795c1337edeae51d02cd8216f06216ace060a6145', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:22', '2025-05-10 14:22:22'),
(12, 'App\\Models\\Admin', 2, 'myapptoken', '0906162bd22087237c9ddd1ab28e6cebc8413616d8b2d6056225ce028568c7b2', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:23', '2025-05-10 14:22:23'),
(13, 'App\\Models\\Admin', 2, 'myapptoken', '0bc6a8da5484a46e0158f1e03080fb5c75d802d40c06400d37b6a8421b5d258c', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:24', '2025-05-10 14:22:24'),
(14, 'App\\Models\\Admin', 2, 'myapptoken', '03aaa201bd374b9b6b509fe117d71a904a6a023f0d8f4ba3add8acae96401631', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:25', '2025-05-10 14:22:25'),
(15, 'App\\Models\\Admin', 2, 'myapptoken', '2aeac650d7f21b9515bfea2102895b5910ed54c0fb4bcec202b2b610f3820527', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:25', '2025-05-10 14:22:25'),
(16, 'App\\Models\\Admin', 2, 'myapptoken', '78cc4f4cad8705c662b8235bc451cdfd1e4a08c257aadc4e409f7660bc9618be', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:26', '2025-05-10 14:22:26'),
(17, 'App\\Models\\Admin', 2, 'myapptoken', '6381a4b4a771d5523ccd8be66b44ec75408a1682918a7fbf2a3825957f8b4a9d', '[\"*\"]', NULL, NULL, '2025-05-10 14:22:27', '2025-05-10 14:22:27'),
(18, 'App\\Models\\Admin', 2, 'myapptoken', '0cd0e454c9ebf7ab990802cd6e5abc55fb56b1681a793183413ebbc962d4f3c6', '[\"*\"]', NULL, NULL, '2025-05-10 14:33:04', '2025-05-10 14:33:04'),
(19, 'App\\Models\\Admin', 2, 'myapptoken', '9383471a443657155ac9f68d333c5c06eb05c979d49a5d9bc9d1132f553f63db', '[\"*\"]', NULL, NULL, '2025-05-11 21:20:28', '2025-05-11 21:20:28'),
(20, 'App\\Models\\Admin', 2, 'myapptoken', 'a9026d30a9ab9fee3e4c6b46b671804e9fac1b0490391b1a92a746f2ea237f1f', '[\"*\"]', NULL, NULL, '2025-05-11 23:06:55', '2025-05-11 23:06:55'),
(21, 'App\\Models\\Admin', 2, 'myapptoken', '08385ca4f6bd68dd89df53317a12a00d078be3d41ed3f07ed5d745eb8c6723fd', '[\"*\"]', NULL, NULL, '2025-05-11 23:25:34', '2025-05-11 23:25:34'),
(22, 'App\\Models\\Admin', 2, 'myapptoken', '012372c14b8e69ef6ccd811f769c21af9d3a1bbd39a6f90b71945598a820be32', '[\"*\"]', NULL, NULL, '2025-05-11 23:29:49', '2025-05-11 23:29:49'),
(23, 'App\\Models\\Admin', 2, 'myapptoken', '867c629ed9af15c2a814c4bb58b4a1424a058508fdaa6860a40b75a168ce42fd', '[\"*\"]', NULL, NULL, '2025-05-11 23:41:53', '2025-05-11 23:41:53'),
(24, 'App\\Models\\User', 2, 'myapptoken', '1e5bed57dd4dfe0d14444f81481ce5202a5107070d7458847e61cdbee74ef1ac', '[\"*\"]', NULL, NULL, '2025-05-11 23:47:56', '2025-05-11 23:47:56'),
(25, 'App\\Models\\User', 2, 'myapptoken', '9e9f79d76228f16749acffdfacc630a4c4be91167fab6534706ae11fc3086573', '[\"*\"]', NULL, NULL, '2025-05-11 23:52:13', '2025-05-11 23:52:13'),
(26, 'App\\Models\\Admin', 2, 'myapptoken', '48b88e4fa7a793f22de72a8f715b4fab7f94965db0213db3435ba1972efb4cae', '[\"*\"]', NULL, NULL, '2025-05-11 23:55:10', '2025-05-11 23:55:10'),
(27, 'App\\Models\\Admin', 2, 'myapptoken', '340753751072cc0f603476ff33ac42cb9f97c82c4abc9e024718a1c16d89d04a', '[\"*\"]', NULL, NULL, '2025-05-13 07:38:39', '2025-05-13 07:38:39'),
(28, 'App\\Models\\Admin', 2, 'myapptoken', '6ad1e952e3d4d2966b1f8747b6b731e4c1776dc4504022a6894a04801f16a980', '[\"*\"]', NULL, NULL, '2025-05-13 07:40:52', '2025-05-13 07:40:52'),
(29, 'App\\Models\\User', 3, 'myapptoken', '5090e76d8f9d2d35095d19e7c039e1b93a9043c1cd821120c4082fc349302131', '[\"*\"]', NULL, NULL, '2025-05-13 10:30:33', '2025-05-13 10:30:33'),
(30, 'App\\Models\\Admin', 2, 'myapptoken', 'ceb9c2532bcc82f4c26d30853bbdb8a097ee8725621fa8d6bb6bccb754d5f8f1', '[\"*\"]', NULL, NULL, '2025-05-13 10:31:37', '2025-05-13 10:31:37'),
(31, 'App\\Models\\Admin', 2, 'myapptoken', 'b9cdc27789fa483f63892f02511653e9a6af3df395089253b3dec671da77d27f', '[\"*\"]', NULL, NULL, '2025-05-13 10:31:38', '2025-05-13 10:31:38'),
(32, 'App\\Models\\Admin', 2, 'myapptoken', '19d7fec152ae1b0a2bcc81257c3c911224ddc49df922020585a39d7bef5d5972', '[\"*\"]', NULL, NULL, '2025-05-13 11:42:16', '2025-05-13 11:42:16'),
(33, 'App\\Models\\Admin', 2, 'myapptoken', '113d59ef629edf23b4cd4a6bce70f32356c4d445442ccbb29f9351cf2a37831e', '[\"*\"]', NULL, NULL, '2025-05-13 11:51:39', '2025-05-13 11:51:39'),
(34, 'App\\Models\\Admin', 2, 'myapptoken', '7ee782950e05edf87cf8dafffc9d440c5204e68a20a352757c2cc4607ccd76ba', '[\"*\"]', NULL, NULL, '2025-05-13 11:51:42', '2025-05-13 11:51:42'),
(35, 'App\\Models\\User', 3, 'myapptoken', '02564b5c3a0345efecf35db9cd40de1f226c0214ebc1969a63c469c9f0153a29', '[\"*\"]', NULL, NULL, '2025-05-13 11:55:42', '2025-05-13 11:55:42'),
(36, 'App\\Models\\Admin', 2, 'myapptoken', '00d96d515d3c37c497c54aa611b8683999b41c4e6025eced2dc430c919a987b3', '[\"*\"]', NULL, NULL, '2025-05-13 11:56:36', '2025-05-13 11:56:36'),
(37, 'App\\Models\\Admin', 2, 'myapptoken', 'd626969678dc6995e5ff0f9c6af233087183ed517a942b001d45f0f475e69ee3', '[\"*\"]', NULL, NULL, '2025-05-13 11:57:45', '2025-05-13 11:57:45'),
(38, 'App\\Models\\Admin', 2, 'myapptoken', '81215065b20102c1d40824f0fd4a01b7f962ff7dfcb549a31c0e9b119aca48e8', '[\"*\"]', NULL, NULL, '2025-05-13 14:05:21', '2025-05-13 14:05:21'),
(39, 'App\\Models\\Admin', 2, 'myapptoken', '43dc2df5bcf67bc2c508eeb42ff81fd3a8597234552ad0a29f2f7710477c1bf5', '[\"*\"]', NULL, NULL, '2025-05-13 14:06:12', '2025-05-13 14:06:12'),
(40, 'App\\Models\\Admin', 2, 'myapptoken', '771e997825e4970e0642f62525226ab874bba5608d95c9e04e3a72e63c6ee453', '[\"*\"]', NULL, NULL, '2025-05-14 18:20:43', '2025-05-14 18:20:43'),
(41, 'App\\Models\\User', 3, 'myapptoken', 'b06bc2a6719f4ff996cf254cfbdf2e4d1b443a7dd2adaf58633abf8e42019599', '[\"*\"]', NULL, NULL, '2025-05-14 18:21:03', '2025-05-14 18:21:03'),
(42, 'App\\Models\\Admin', 2, 'myapptoken', 'b7527465de64660e79e249b4cfe7f0d6bf3bb8aa020b4c9e4fe76e06316c86a8', '[\"*\"]', NULL, NULL, '2025-05-14 18:21:27', '2025-05-14 18:21:27'),
(43, 'App\\Models\\User', 3, 'myapptoken', '62748843ada13d34b030e4c0ac5d15f9cf23c2313ae6c41094e9fd9f3b771643', '[\"*\"]', NULL, NULL, '2025-05-14 18:21:37', '2025-05-14 18:21:37'),
(44, 'App\\Models\\User', 3, 'myapptoken', '39c96f0dc5ba0900c72e25f1425ef77e15dbc12b5f86441594338d08915d0448', '[\"*\"]', NULL, NULL, '2025-05-14 18:22:42', '2025-05-14 18:22:42'),
(45, 'App\\Models\\Admin', 2, 'myapptoken', 'fe31e1f3ddeeabb7db7fa75c7dd72bd66d0482e96730bfd1e21b626a9421a647', '[\"*\"]', NULL, NULL, '2025-05-14 18:22:51', '2025-05-14 18:22:51'),
(46, 'App\\Models\\Admin', 2, 'myapptoken', '34925333f8cbfd79259d72564087bfc52ccec0a23d2377d6e394934d9ebe8cc3', '[\"*\"]', NULL, NULL, '2025-05-14 18:27:13', '2025-05-14 18:27:13'),
(47, 'App\\Models\\User', 3, 'myapptoken', '0ca29d3d3facfd2edfaec63cea655528bfc3bcfbbdb875bca227b794173130a8', '[\"*\"]', NULL, NULL, '2025-05-14 18:27:22', '2025-05-14 18:27:22'),
(48, 'App\\Models\\User', 3, 'myapptoken', '43c4cf202c334b571cb66891a1a414764acea9584334cedf43d1f821a56c70bb', '[\"*\"]', NULL, NULL, '2025-05-14 18:29:54', '2025-05-14 18:29:54'),
(49, 'App\\Models\\User', 3, 'myapptoken', '763bc21eb2c5f7afe234b2633be5f5f868ec35a0bd4dbd0cf2fef4d23ac26518', '[\"*\"]', NULL, NULL, '2025-05-14 18:30:03', '2025-05-14 18:30:03'),
(50, 'App\\Models\\User', 3, 'myapptoken', 'c2bc14243a2a941fbd0532c51220eeec08341ba4c08e60160b1f2d6aab40c94e', '[\"*\"]', NULL, NULL, '2025-05-14 18:32:24', '2025-05-14 18:32:24'),
(51, 'App\\Models\\Admin', 2, 'myapptoken', 'd1d0657811e9e5d256ed2ba738e63414280455b611ee9cba3afcc4d2a4af92ab', '[\"*\"]', NULL, NULL, '2025-05-14 18:32:35', '2025-05-14 18:32:35'),
(52, 'App\\Models\\Admin', 2, 'myapptoken', 'a5ee9c369eaa63cc1986cc0a40c2f6d9b824c1e4fadefc15771b0fb9a30d366f', '[\"*\"]', NULL, NULL, '2025-05-14 18:32:56', '2025-05-14 18:32:56'),
(53, 'App\\Models\\Admin', 2, 'myapptoken', 'f9f2f0bec172409573e5c947e848272eee961816f6a64d63a600673734381c5b', '[\"*\"]', NULL, NULL, '2025-05-14 18:41:45', '2025-05-14 18:41:45'),
(54, 'App\\Models\\User', 3, 'myapptoken', '21c844b7754d84f8538f42175290ebdd2f51d5072fc0d835c3e8790beecc1296', '[\"*\"]', NULL, NULL, '2025-05-15 13:34:53', '2025-05-15 13:34:53'),
(55, 'App\\Models\\User', 3, 'myapptoken', '6c44d25753d478ddc4c012a1592a8b5805e8bcaab48025bd89de8736d73848fa', '[\"*\"]', NULL, NULL, '2025-05-15 13:34:55', '2025-05-15 13:34:55'),
(56, 'App\\Models\\User', 3, 'myapptoken', 'ff74ae1a561c405dcaedceee779e293cc0e9d5f0d432fafa0c818750ff322d51', '[\"*\"]', NULL, NULL, '2025-05-15 14:55:30', '2025-05-15 14:55:30'),
(57, 'App\\Models\\User', 3, 'myapptoken', '921c06cee2ba2655bf32ee51f5bc32cc30e4625d46e25e076d1c2d5fe2aa9335', '[\"*\"]', NULL, NULL, '2025-05-15 15:38:15', '2025-05-15 15:38:15'),
(58, 'App\\Models\\User', 3, 'myapptoken', 'f60277c2a5103ab6374d27ca0c263c24d3ce32cb590dc4040a014a5f51bba853', '[\"*\"]', NULL, NULL, '2025-05-15 15:49:01', '2025-05-15 15:49:01'),
(59, 'App\\Models\\User', 3, 'myapptoken', '3131cc09dbfcdcea7d23d70fb4aa1faa5f09f861f22ad55da22f4d5d6aefbd59', '[\"*\"]', NULL, NULL, '2025-05-15 15:51:43', '2025-05-15 15:51:43'),
(60, 'App\\Models\\User', 3, 'myapptoken', '4e917b75998c19c1989955493c9630753f69c2ca66c84c62a70511592247b8f0', '[\"*\"]', '2025-05-15 16:06:39', NULL, '2025-05-15 16:06:18', '2025-05-15 16:06:39'),
(61, 'App\\Models\\Admin', 2, 'myapptoken', 'f36f56485d2f5b82eb070543be1f98734ca28b292d91f57fecf74bb24f33b891', '[\"*\"]', NULL, NULL, '2025-05-15 16:10:19', '2025-05-15 16:10:19'),
(62, 'App\\Models\\Admin', 2, 'myapptoken', '21d673c81889b563be41cf53bbd021fa9447943e104d686ae37cbedaf25764b8', '[\"*\"]', NULL, NULL, '2025-05-15 16:13:47', '2025-05-15 16:13:47'),
(63, 'App\\Models\\User', 3, 'myapptoken', '2039dcb81517c9f2c17e4363e8d08774216c0d76492246d9e53bb24822979e8f', '[\"*\"]', '2025-05-22 07:11:30', NULL, '2025-05-16 15:28:19', '2025-05-22 07:11:30'),
(64, 'App\\Models\\Admin', 2, 'myapptoken', 'e2bcf24d7af90fff23d672cec83f21c48147b677381d5aa855d03eeb67f9b158', '[\"*\"]', NULL, NULL, '2025-05-16 15:36:18', '2025-05-16 15:36:18'),
(65, 'App\\Models\\Admin', 2, 'myapptoken', 'b2a9862ebfb07abbb2e627dfc2fa47e650c0094761ff77157c9af061e85dd8c2', '[\"*\"]', NULL, NULL, '2025-05-16 16:36:35', '2025-05-16 16:36:35'),
(66, 'App\\Models\\Admin', 2, 'myapptoken', '9ee087dbf383920cca1569179a89ce17612c6ef5354ffc83b576fd1ed62ff0f3', '[\"*\"]', NULL, NULL, '2025-05-16 17:19:10', '2025-05-16 17:19:10'),
(67, 'App\\Models\\Admin', 2, 'myapptoken', 'eda9f152283cbb0933a70d52dc423ab3cdcd0243db9cb242b5a36ea690b2a22e', '[\"*\"]', NULL, NULL, '2025-05-16 17:41:00', '2025-05-16 17:41:00'),
(68, 'App\\Models\\Admin', 2, 'myapptoken', '010030c6601c7dddea23094294a6513f8af867e1b93659b6b7ab30079a7e2ab8', '[\"*\"]', NULL, NULL, '2025-05-16 17:49:42', '2025-05-16 17:49:42'),
(69, 'App\\Models\\Admin', 2, 'myapptoken', 'aef82f7ce585798c20ca347c0e437d24813a78bda3c590a9d3aedfb989d22486', '[\"*\"]', NULL, NULL, '2025-05-17 07:54:26', '2025-05-17 07:54:26'),
(70, 'App\\Models\\Admin', 2, 'myapptoken', 'd6c548b967fbdaf07457572d79b6e05321f9a481d2f1e798af1b27c70746ae83', '[\"*\"]', NULL, NULL, '2025-05-17 08:04:31', '2025-05-17 08:04:31'),
(71, 'App\\Models\\Admin', 2, 'myapptoken', '421aa5df9546ad9b62bf039c7fec4163fcafac84229c8cce43f9c9c23926a218', '[\"*\"]', NULL, NULL, '2025-05-18 17:07:58', '2025-05-18 17:07:58'),
(72, 'App\\Models\\Admin', 2, 'myapptoken', '11b5188af2f2909e48cf6448cc01b2eb77ff1452fe0a0b24d9f7d29184707263', '[\"*\"]', NULL, NULL, '2025-05-19 06:54:25', '2025-05-19 06:54:25'),
(73, 'App\\Models\\Admin', 2, 'myapptoken', 'c1b15c43990eb387bef7edab529d1709e870ec9888d6179d1f7e925c8882ba0c', '[\"*\"]', NULL, NULL, '2025-05-19 07:30:43', '2025-05-19 07:30:43'),
(74, 'App\\Models\\Admin', 2, 'myapptoken', '8dbc087d2a927c88b1adbb3a3ac6412bec3c57c4d415781080f919dfa95d15e4', '[\"*\"]', NULL, NULL, '2025-05-19 07:44:20', '2025-05-19 07:44:20'),
(75, 'App\\Models\\Admin', 2, 'myapptoken', '26b326593529a7e6f001c1d800662b01a2c66163157e52cf5857ad694f8b95ee', '[\"*\"]', NULL, NULL, '2025-05-19 10:20:39', '2025-05-19 10:20:39'),
(76, 'App\\Models\\Admin', 2, 'myapptoken', 'e6e760889ca1ae402e974a5b81d51ad3ed221f6be9ceaa463ee75eacd7dbf9da', '[\"*\"]', NULL, NULL, '2025-05-19 10:31:11', '2025-05-19 10:31:11'),
(77, 'App\\Models\\Admin', 2, 'myapptoken', '7a50504e75167350b74344843d5937822d4649235d39243f20fee41144f300da', '[\"*\"]', NULL, NULL, '2025-05-19 10:31:13', '2025-05-19 10:31:13'),
(78, 'App\\Models\\Admin', 2, 'myapptoken', 'e3602c1ccec1d0ec702363bc985d22ca668c4ccbe7665e8fd477e818178a9cd4', '[\"*\"]', NULL, NULL, '2025-05-19 11:00:16', '2025-05-19 11:00:16'),
(79, 'App\\Models\\Admin', 2, 'myapptoken', 'b5fb9f829672f540a572b1760ba8b254774df5e097f6849d76ec482d872186a0', '[\"*\"]', NULL, NULL, '2025-05-20 17:29:49', '2025-05-20 17:29:49'),
(80, 'App\\Models\\Admin', 2, 'myapptoken', '8eab117615b277e0652209126c68f7dc54269152756faa5842796410984d1022', '[\"*\"]', NULL, NULL, '2025-05-20 18:22:18', '2025-05-20 18:22:18'),
(81, 'App\\Models\\Admin', 2, 'myapptoken', 'f385ad062477b531044ba00c01d815de27d0e3d6cd6714e0e67984010dd612f8', '[\"*\"]', NULL, NULL, '2025-05-20 18:24:51', '2025-05-20 18:24:51'),
(82, 'App\\Models\\Admin', 2, 'myapptoken', '688fca3298346a72d24d285209a39db76ec1cab753343e22f87dabbc82f250cc', '[\"*\"]', NULL, NULL, '2025-05-20 19:28:39', '2025-05-20 19:28:39'),
(83, 'App\\Models\\Admin', 2, 'myapptoken', 'cb95943d4e54d8439a01a83484212c6477da32383c55684729c20a30e49367b1', '[\"*\"]', NULL, NULL, '2025-05-20 23:15:28', '2025-05-20 23:15:28'),
(84, 'App\\Models\\Admin', 2, 'myapptoken', '204fc14847f1c8ed235c90861c2cd1f20974cd67a333eab92db71ef0f7253fa6', '[\"*\"]', NULL, NULL, '2025-05-21 16:28:48', '2025-05-21 16:28:48'),
(85, 'App\\Models\\Admin', 2, 'myapptoken', 'a277500d6504fe33df441c0693c88a97945c283bbf9ed8d3cdb5c2ff182a7768', '[\"*\"]', NULL, NULL, '2025-05-21 16:31:16', '2025-05-21 16:31:16'),
(86, 'App\\Models\\Admin', 2, 'myapptoken', 'c97b84214c4fc62303841a1064003382dc2c4f19bac9fd372db021cd83f069f4', '[\"*\"]', NULL, NULL, '2025-05-21 17:07:21', '2025-05-21 17:07:21'),
(87, 'App\\Models\\Admin', 2, 'myapptoken', '9aceedb35c267fa82fb9021e410a8eb7314666a62d07c2b0b17dcb167f4c8ad2', '[\"*\"]', NULL, NULL, '2025-05-22 06:58:01', '2025-05-22 06:58:01'),
(88, 'App\\Models\\User', 4, 'myapptoken', 'fa66e8754e280f92e2b29d82e3d3db466a245845bb83f6fc1b0a7d82a2a2bf1b', '[\"*\"]', '2025-05-27 12:14:50', NULL, '2025-05-22 07:13:18', '2025-05-27 12:14:50'),
(89, 'App\\Models\\User', 4, 'myapptoken', 'eae490d5291980721be81ed20063f8a817672a20635808fb023ca64a79480fb0', '[\"*\"]', '2025-05-22 08:34:47', NULL, '2025-05-22 08:34:20', '2025-05-22 08:34:47'),
(90, 'App\\Models\\Admin', 2, 'myapptoken', '4d6eea23c12737ae2b448a615af86d01d730c2bbe8e1935043f852ba603b355f', '[\"*\"]', NULL, NULL, '2025-05-22 08:38:10', '2025-05-22 08:38:10'),
(91, 'App\\Models\\Admin', 2, 'myapptoken', 'eb6b6512f7a14c8a5b1c65dec8b8fe24526e2c31e7b3da228e30d95a9a1f28cd', '[\"*\"]', NULL, NULL, '2025-05-22 09:31:25', '2025-05-22 09:31:25'),
(92, 'App\\Models\\Admin', 2, 'myapptoken', '7cc48de87e70cde5bd3dffc5a29409085317ac299eec849e1bb66e5a65c6914b', '[\"*\"]', NULL, NULL, '2025-05-22 09:36:36', '2025-05-22 09:36:36'),
(93, 'App\\Models\\Admin', 2, 'myapptoken', 'afe84a5390306135df71b6ce1be14c93103240cdaee3334a363229d3752f9338', '[\"*\"]', NULL, NULL, '2025-05-22 11:39:04', '2025-05-22 11:39:04'),
(94, 'App\\Models\\Admin', 2, 'myapptoken', 'b852664694a865ad93d261859b3e49732c0ed10b472fd77443aa35a583df1247', '[\"*\"]', NULL, NULL, '2025-05-23 16:18:21', '2025-05-23 16:18:21'),
(95, 'App\\Models\\Admin', 2, 'myapptoken', '207580a93cceab12e5f49304f7064499ec4a7aeaabcb53d30ebc2d981cf66785', '[\"*\"]', NULL, NULL, '2025-05-27 10:22:52', '2025-05-27 10:22:52'),
(96, 'App\\Models\\Admin', 2, 'myapptoken', '7ebca213e4d48cbf5e0a4992efb46126ce150b8a22a66d0d601d1e3844771a50', '[\"*\"]', NULL, NULL, '2025-05-27 11:28:15', '2025-05-27 11:28:15'),
(97, 'App\\Models\\Admin', 2, 'myapptoken', '05c9ad191d7ddbd7f688ae26579923d73cb376119e54c955336200bf7459c6fe', '[\"*\"]', NULL, NULL, '2025-05-27 11:32:42', '2025-05-27 11:32:42'),
(98, 'App\\Models\\Admin', 2, 'myapptoken', '9022fd53a45d54189b5faa0175ad165d2beb9400e548a08246c47e9cdd5c3beb', '[\"*\"]', NULL, NULL, '2025-05-27 11:40:21', '2025-05-27 11:40:21'),
(99, 'App\\Models\\User', 3, 'myapptoken', '9b359ec7291381a094001f8561ec24ac40696c55eed31948ab34230d72a2278e', '[\"*\"]', '2025-05-31 06:55:38', NULL, '2025-05-31 06:54:50', '2025-05-31 06:55:38'),
(100, 'App\\Models\\User', 3, 'myapptoken', 'ede6ce24fd31d848e551246f542d0c34a22dd37f5d000711a707a7f47e6e1c01', '[\"*\"]', '2025-05-31 07:15:30', NULL, '2025-05-31 06:56:24', '2025-05-31 07:15:30'),
(101, 'App\\Models\\Admin', 2, 'myapptoken', 'a0f60cd7f64d5fedc835bc642f92b61b842e165f0e536094966172a744fdc762', '[\"*\"]', NULL, NULL, '2025-05-31 07:33:06', '2025-05-31 07:33:06'),
(102, 'App\\Models\\User', 3, 'myapptoken', '19d5897229fad820b54f92738720fad4938088ded3ae931b52ae84cb8e46f86d', '[\"*\"]', '2025-06-06 12:13:46', NULL, '2025-05-31 07:37:11', '2025-06-06 12:13:46'),
(103, 'App\\Models\\Admin', 2, 'myapptoken', 'aea94a344091d01f3b9cbcb0a409d3e5e8106b39bdd725dae6f3df05b5793bdc', '[\"*\"]', NULL, NULL, '2025-06-01 08:13:57', '2025-06-01 08:13:57'),
(104, 'App\\Models\\Admin', 2, 'myapptoken', '3511205c232f53250771a88c03d0d353fc639c9fdbb120b5fc8164f1a7feb791', '[\"*\"]', NULL, NULL, '2025-06-01 08:14:00', '2025-06-01 08:14:00'),
(105, 'App\\Models\\Admin', 2, 'myapptoken', 'ea53f24208d3c93d13f1d87209b502b92fe940a1180f5d3d3370945f59d4e9ed', '[\"*\"]', NULL, NULL, '2025-06-01 21:45:42', '2025-06-01 21:45:42'),
(106, 'App\\Models\\Admin', 2, 'myapptoken', 'e040af35691a6c08ae250067b1fb29fb8d72280f9354e55f125ac02b118cb443', '[\"*\"]', NULL, NULL, '2025-06-01 21:45:44', '2025-06-01 21:45:44'),
(107, 'App\\Models\\Admin', 2, 'myapptoken', 'f2713872f80dee2441d69517b9c9c1dca97ffadd9ea7adf07863f4d6130f819c', '[\"*\"]', NULL, NULL, '2025-06-01 21:45:45', '2025-06-01 21:45:45'),
(108, 'App\\Models\\Admin', 2, 'myapptoken', '56d47b4f024a635a9c9713a4cb5733fb35b672d464af022c25bbaf717772af79', '[\"*\"]', NULL, NULL, '2025-06-03 08:21:30', '2025-06-03 08:21:30'),
(109, 'App\\Models\\Admin', 2, 'myapptoken', 'fc0abb23c418f498e9e82d80ed653011868e1579c0b1b2245a67a7fed25de9ef', '[\"*\"]', NULL, NULL, '2025-06-03 08:41:53', '2025-06-03 08:41:53'),
(110, 'App\\Models\\Admin', 2, 'myapptoken', 'b30a2ee63d9153da5cc0899b6b0007660a69654fc315edb3998531d10b0f5e16', '[\"*\"]', NULL, NULL, '2025-06-04 07:47:48', '2025-06-04 07:47:48'),
(111, 'App\\Models\\Admin', 2, 'myapptoken', 'f21488539162a73ad920ad416063f918b927cbcb0b8ed4ff2a86b13a474bb803', '[\"*\"]', NULL, NULL, '2025-06-04 09:00:02', '2025-06-04 09:00:02'),
(112, 'App\\Models\\Admin', 2, 'myapptoken', 'b64b994b82b434a7a74bff20f0491d5332d65c63fd1b65e04a972e040b36ae13', '[\"*\"]', NULL, NULL, '2025-06-06 12:14:50', '2025-06-06 12:14:50'),
(113, 'App\\Models\\Admin', 2, 'myapptoken', '0004bc4334aed306a788a358eb1ca36c2daa3d424076949e24b19dc0bf905e09', '[\"*\"]', NULL, NULL, '2025-06-06 12:16:24', '2025-06-06 12:16:24'),
(114, 'App\\Models\\Admin', 2, 'myapptoken', 'cc653992b79d13da04c5d28cfdb39ea2cffef932783a4c444e324415ec911514', '[\"*\"]', NULL, NULL, '2025-06-11 11:07:27', '2025-06-11 11:07:27'),
(115, 'App\\Models\\User', 3, 'myapptoken', '7694bce8df3862cf82d472156015afbcd50f34bfca91689006877e431c4ce639', '[\"*\"]', '2025-06-13 11:54:44', NULL, '2025-06-11 11:07:40', '2025-06-13 11:54:44'),
(116, 'App\\Models\\Admin', 2, 'myapptoken', '3c576dc15ad465c9d6b6c420c0355e2fa0488c72f8304597abe6a6a14692a7f7', '[\"*\"]', NULL, NULL, '2025-06-11 15:09:16', '2025-06-11 15:09:16'),
(117, 'App\\Models\\Admin', 2, 'myapptoken', '5664da1a63c3f71da897a8ff6a764e9b0ff8bff3d4a1a26a6b741074f035f370', '[\"*\"]', NULL, NULL, '2025-06-11 20:18:47', '2025-06-11 20:18:47'),
(118, 'App\\Models\\Admin', 2, 'myapptoken', '7c88e5f7ae2958d24addd4eb135ed37edefe437b5c3f00a89abfad209e06049e', '[\"*\"]', NULL, NULL, '2025-06-12 13:09:31', '2025-06-12 13:09:31'),
(119, 'App\\Models\\Admin', 2, 'myapptoken', '41cb6467f597a4cbef1b750a1a5cb23fae6fe0ff5ae7b0c498c73f2ecaa7014c', '[\"*\"]', NULL, NULL, '2025-06-12 13:09:36', '2025-06-12 13:09:36'),
(120, 'App\\Models\\Admin', 2, 'myapptoken', '8037ca17f7cf9e311299dff48c52dbaf7fff602bccfa2268f0502451f40dfc37', '[\"*\"]', NULL, NULL, '2025-06-12 13:18:27', '2025-06-12 13:18:27'),
(121, 'App\\Models\\Admin', 2, 'myapptoken', 'cd15213b4645843a188946273d5470b9c8d21224a74b9d7146af8155d1e16bcc', '[\"*\"]', NULL, NULL, '2025-06-12 13:19:51', '2025-06-12 13:19:51'),
(122, 'App\\Models\\Admin', 2, 'myapptoken', '11d64fff411177302b1c07c3e1141c87e66d7bd6996e9f90059c3169af2db3d8', '[\"*\"]', NULL, NULL, '2025-06-12 15:04:25', '2025-06-12 15:04:25'),
(123, 'App\\Models\\Admin', 2, 'myapptoken', '8c9d3ed79e6d7c8507392aedebb6904211e7a09eb4565822e4417b909d27b516', '[\"*\"]', NULL, NULL, '2025-06-13 10:26:45', '2025-06-13 10:26:45'),
(124, 'App\\Models\\Admin', 2, 'myapptoken', '5ff3d6c7776e4c62cc69d868a64b12c79403f99d837e1d4195ded43462904337', '[\"*\"]', NULL, NULL, '2025-06-13 10:26:47', '2025-06-13 10:26:47'),
(125, 'App\\Models\\Admin', 2, 'myapptoken', '662a6439960f4f394b580b4726cc83cf5752d1e84d46a2ad7f0a7a568963b918', '[\"*\"]', NULL, NULL, '2025-06-13 10:26:48', '2025-06-13 10:26:48'),
(126, 'App\\Models\\Admin', 2, 'myapptoken', 'e0281bde1906fa4b8539e41e94becd7ad1a11c5c75ac99e7c34bdfe3977bfdf7', '[\"*\"]', NULL, NULL, '2025-06-13 10:26:49', '2025-06-13 10:26:49'),
(127, 'App\\Models\\Admin', 2, 'myapptoken', '24ef8f9793ec99984ad714c507dafd6f785b65eef71f583e34f8c7b430d61920', '[\"*\"]', NULL, NULL, '2025-06-13 10:26:50', '2025-06-13 10:26:50'),
(128, 'App\\Models\\Admin', 2, 'myapptoken', 'e747b0ac165b8d759b01e154af1154a574f704fd55e116d574917de5d853edcb', '[\"*\"]', NULL, NULL, '2025-06-13 10:26:51', '2025-06-13 10:26:51'),
(129, 'App\\Models\\Admin', 2, 'myapptoken', '853adc6ad2c083888a6e248b1c470a5b792264a01897510be6fb56bf7a717b9e', '[\"*\"]', NULL, NULL, '2025-06-13 10:26:52', '2025-06-13 10:26:52'),
(130, 'App\\Models\\Admin', 2, 'myapptoken', 'cda2771c8d32a477d4e7262825ed0bbf7b99c28fed7b434306352770cc57b5b8', '[\"*\"]', NULL, NULL, '2025-06-13 10:45:45', '2025-06-13 10:45:45'),
(131, 'App\\Models\\Admin', 2, 'myapptoken', '84aa58ce8c83d19417d47f94ed1259df290ff8498c5a8e91abda6f05b9afeb78', '[\"*\"]', NULL, NULL, '2025-06-13 11:55:25', '2025-06-13 11:55:25'),
(132, 'App\\Models\\User', 3, 'myapptoken', 'f2e4c1cfecf3d34c4e22e4708aca9035dde3c5a15bfe9c70bb3c1957cb6b8869', '[\"*\"]', '2025-06-16 11:31:15', NULL, '2025-06-13 13:23:33', '2025-06-16 11:31:15'),
(133, 'App\\Models\\Admin', 2, 'myapptoken', 'afadee91fb9027ef0b130fdf2c2e0bf1e7a4e877fa68e4bab2f23d4b574ae895', '[\"*\"]', NULL, NULL, '2025-06-13 13:23:51', '2025-06-13 13:23:51'),
(134, 'App\\Models\\Admin', 2, 'myapptoken', 'f3b23d7a50cbb8f6b078e03561f1c3397770e0838740268f616ecc03ebd7af4f', '[\"*\"]', NULL, NULL, '2025-06-13 13:25:13', '2025-06-13 13:25:13'),
(135, 'App\\Models\\Admin', 2, 'myapptoken', '64d1ecb9c4f8340dd719408d7cbd6143b82617880313cdd617b650eb3d311bfe', '[\"*\"]', NULL, NULL, '2025-06-13 18:13:53', '2025-06-13 18:13:53'),
(136, 'App\\Models\\Admin', 2, 'myapptoken', 'f5746080b78db46e4391fffb82b54efea72d2b050baf6983cde561bb0191fd2e', '[\"*\"]', NULL, NULL, '2025-06-13 18:22:48', '2025-06-13 18:22:48'),
(137, 'App\\Models\\Admin', 2, 'myapptoken', '2848a9d6128594cb561302b8604a65e518e64b88802b493517074e6f22aea49b', '[\"*\"]', NULL, NULL, '2025-06-13 18:32:44', '2025-06-13 18:32:44'),
(138, 'App\\Models\\Admin', 2, 'myapptoken', '5d2fbc077f1104dbc9e86e4e5698efaeeeedb1da34054f0d19f8b913cf78f166', '[\"*\"]', NULL, NULL, '2025-06-13 18:44:36', '2025-06-13 18:44:36'),
(139, 'App\\Models\\Admin', 2, 'myapptoken', '4e932ec1d290d56983f096488fd4e83fb6eecd3ca13015e55aeee3f9fe2e57ce', '[\"*\"]', NULL, NULL, '2025-06-16 11:28:57', '2025-06-16 11:28:57'),
(140, 'App\\Models\\User', 3, 'myapptoken', '5a43fd7d60988b2c4ad21d0ac5967af69fe1817dcfaff0127df4553257828409', '[\"*\"]', '2025-06-16 12:51:27', NULL, '2025-06-16 12:04:08', '2025-06-16 12:51:27'),
(141, 'App\\Models\\User', 3, 'myapptoken', '419bc1834919c6b91971be05c81036a3e43bacd6898006b318178aae4cfa0276', '[\"*\"]', '2025-06-16 13:45:46', NULL, '2025-06-16 13:08:18', '2025-06-16 13:45:46'),
(142, 'App\\Models\\Admin', 2, 'admin-token', 'f88281a5f634e9e02398e6c8b02b028928e2ecad33ae7ad42f5cd309e0102ba6', '[\"*\"]', NULL, NULL, '2025-06-16 13:09:16', '2025-06-16 13:09:16'),
(143, 'App\\Models\\Admin', 2, 'admin-token', 'ae770206ed9281d49aa6856bf1965766449b38e03e6d47b917174012ee48ee64', '[\"*\"]', NULL, NULL, '2025-06-16 13:17:21', '2025-06-16 13:17:21'),
(144, 'App\\Models\\Admin', 2, 'admin-token', '0d84f5fa11c5c1fe56d75b4c67fe449f220e37ff388583763481a83255ab3ebb', '[\"*\"]', NULL, NULL, '2025-06-16 13:29:51', '2025-06-16 13:29:51'),
(145, 'App\\Models\\Admin', 2, 'admin-token', '3069cb19f9b0d5e1ed21514baf4a76940b3c087fe081987e424b63afa0144808', '[\"*\"]', NULL, NULL, '2025-06-16 13:40:37', '2025-06-16 13:40:37'),
(146, 'App\\Models\\Admin', 2, 'admin-token', '521a36a5d4c44d7757a9f2cc9ff3f1a04a072c19f2f4afec00d798bf010ce8dc', '[\"*\"]', NULL, NULL, '2025-06-16 13:45:45', '2025-06-16 13:45:45'),
(147, 'App\\Models\\Admin', 2, 'admin-token', 'da41d589645f7fe6c8a614d9b5cd9e841b5f8bb30068d61ba7380faae50f2909', '[\"*\"]', NULL, NULL, '2025-06-16 13:53:47', '2025-06-16 13:53:47'),
(148, 'App\\Models\\Admin', 2, 'admin-token', '5b73b176ca26937e649641a3e3ebce2a6d7535a9e6e056bee0aaeaa12096abbf', '[\"*\"]', NULL, NULL, '2025-06-16 13:54:54', '2025-06-16 13:54:54'),
(149, 'App\\Models\\Admin', 2, 'admin-token', '3b6d74bd48473c84210683e98ecee42665ad2593087633521aff803b6e26e8a7', '[\"*\"]', NULL, NULL, '2025-06-16 13:55:05', '2025-06-16 13:55:05'),
(150, 'App\\Models\\User', 3, 'myapptoken', '4a803e67e213fc7824680192b284e59d9b1779c69c2d835536bb128525a41226', '[\"*\"]', '2025-06-16 13:57:24', NULL, '2025-06-16 13:57:22', '2025-06-16 13:57:24'),
(151, 'App\\Models\\User', 3, 'myapptoken', '5ea51608a697b0bc0f1ec8b0ae03c7b0f0bb424cc68452da1ac41a80986aed7a', '[\"*\"]', NULL, NULL, '2025-06-16 14:01:25', '2025-06-16 14:01:25'),
(152, 'App\\Models\\Admin', 2, 'admin-token', '7c25377957bfc64ec017af42901b5087cf751d61e4e3af985b0a4d4fb0792acf', '[\"*\"]', NULL, NULL, '2025-06-16 14:01:35', '2025-06-16 14:01:35'),
(153, 'App\\Models\\Admin', 2, 'admin-token', '2de76227c42d13b6c9f3269be54db0bb9a0234dfa20e2c401aaed54eec85a23f', '[\"*\"]', NULL, NULL, '2025-06-16 14:08:58', '2025-06-16 14:08:58'),
(154, 'App\\Models\\User', 3, 'myapptoken', 'ccce3325ecdd01148ce5c01706c84480a22e39a0450e136ef2b98aff206f5e14', '[\"*\"]', NULL, NULL, '2025-06-16 14:10:11', '2025-06-16 14:10:11'),
(155, 'App\\Models\\User', 3, 'myapptoken', 'e067335c5e8335d37e14ee720508f2b8c2c511116652ec3c6c5b43be55885d77', '[\"*\"]', NULL, NULL, '2025-06-16 14:16:22', '2025-06-16 14:16:22'),
(156, 'App\\Models\\User', 3, 'myapptoken', '7f68b213640578d44fa2c81065d1d85305c9840e6aaedf9f61103dc789c42129', '[\"*\"]', NULL, NULL, '2025-06-16 14:16:48', '2025-06-16 14:16:48'),
(157, 'App\\Models\\User', 3, 'myapptoken', 'ec6be5e8068f2e8b1f45f17244aff2fc2f12883d72c02f24c7413d38e2fac57e', '[\"*\"]', '2025-06-16 14:22:09', NULL, '2025-06-16 14:17:14', '2025-06-16 14:22:09'),
(158, 'App\\Models\\Admin', 2, 'myapptoken', 'ca361d6bdfc6ccfe83a41f0b324782e06797699698a48806eb38f6d00ba18933', '[\"*\"]', NULL, NULL, '2025-06-16 14:20:40', '2025-06-16 14:20:40'),
(159, 'App\\Models\\Admin', 2, 'myapptoken', 'b803f934b64cbc740d0d74fcb3b97c910c49cca6451d999c3054a07fc9cb6735', '[\"*\"]', NULL, NULL, '2025-06-16 14:21:06', '2025-06-16 14:21:06'),
(160, 'App\\Models\\User', 3, 'myapptoken', 'd1d934d223f98a518253d66479df4ccb62418be0baec3567ec3a6156b9f35be5', '[\"*\"]', NULL, NULL, '2025-06-16 14:29:26', '2025-06-16 14:29:26'),
(161, 'App\\Models\\Admin', 2, 'myapptoken', '8a566d1b4c7a22384a574ff523c13b6c34380daaffb4c042a8d15181f711f5ac', '[\"*\"]', NULL, NULL, '2025-06-16 14:30:33', '2025-06-16 14:30:33'),
(162, 'App\\Models\\User', 3, 'myapptoken', '2ff38ae1c28caf0a7738dadf86f9903b8246824607321d21c0ca832d3ea37553', '[\"*\"]', '2025-06-16 14:32:13', NULL, '2025-06-16 14:31:44', '2025-06-16 14:32:13'),
(163, 'App\\Models\\User', 3, 'myapptoken', 'c65606c46ff480e427acd37c333b07aaa83681ed8f2f67b6b67b60fed38589b0', '[\"*\"]', '2025-06-16 14:46:10', NULL, '2025-06-16 14:34:14', '2025-06-16 14:46:10'),
(164, 'App\\Models\\Admin', 2, 'myapptoken', 'fc62dd0fe1b78e7ecf3578396ca9a19ec1c7e7987a947ab20efd5e2067047e80', '[\"*\"]', NULL, NULL, '2025-06-16 14:39:47', '2025-06-16 14:39:47'),
(165, 'App\\Models\\User', 3, 'myapptoken', 'dbb53c9bdba2f864c533330485424f7e7119367587c232dac645ef2e1e40f482', '[\"*\"]', NULL, NULL, '2025-06-16 14:47:29', '2025-06-16 14:47:29'),
(166, 'App\\Models\\User', 3, 'myapptoken', '6d02f6a158ec36194498a5a09b2be965dcf41dc34ea5d00141007554c2a77ac9', '[\"*\"]', NULL, NULL, '2025-06-16 14:51:09', '2025-06-16 14:51:09'),
(167, 'App\\Models\\User', 3, 'myapptoken', 'a446539f7585771cdefbc28995b9b947dac8fb0d7e9213b08bc303bd6420508f', '[\"*\"]', NULL, NULL, '2025-06-16 14:54:54', '2025-06-16 14:54:54'),
(168, 'App\\Models\\User', 3, 'myapptoken', '71d91345103b130560661f6a7115f2032217d2da55b62e88eada742880cd3cd3', '[\"*\"]', NULL, NULL, '2025-06-16 14:58:33', '2025-06-16 14:58:33'),
(169, 'App\\Models\\User', 3, 'myapptoken', 'd1d0c3ccaf37125d479fd61368357186637c28e97929916a3fe67cce4680d21c', '[\"*\"]', NULL, NULL, '2025-06-16 15:00:00', '2025-06-16 15:00:00'),
(170, 'App\\Models\\User', 3, 'myapptoken', '62c610f427b05eec25465c72d9b55663155cf960bddda13db86d3fad081be0aa', '[\"*\"]', NULL, NULL, '2025-06-16 15:00:32', '2025-06-16 15:00:32'),
(171, 'App\\Models\\User', 3, 'myapptoken', '44b21889c69858626842bad2653e7bc7d6fce2a1c0dd1d4cc4a7024ee7901cbb', '[\"*\"]', NULL, NULL, '2025-06-16 15:00:39', '2025-06-16 15:00:39'),
(172, 'App\\Models\\User', 3, 'myapptoken', 'e41ca7b939d81b83238a68b033f3dcacd1ebbf34e5715d9b1c1bc270ef27bba5', '[\"*\"]', NULL, NULL, '2025-06-16 15:01:05', '2025-06-16 15:01:05'),
(173, 'App\\Models\\User', 3, 'myapptoken', '367d7abff853f14b58548fcf9f9be40fc67e725b896347b7099b7a8c8d075208', '[\"*\"]', NULL, NULL, '2025-06-16 15:01:10', '2025-06-16 15:01:10'),
(174, 'App\\Models\\User', 3, 'myapptoken', 'a5556dce14a67c286bcb12447cd15af3afe627bf9bd39f56b8d5d341c3d6349a', '[\"*\"]', NULL, NULL, '2025-06-16 15:02:04', '2025-06-16 15:02:04'),
(175, 'App\\Models\\User', 3, 'myapptoken', '19051b8d9650353ade071daf57abbaf4e8fab12ace8aa68a499202b3897f6b07', '[\"*\"]', NULL, NULL, '2025-06-16 15:04:06', '2025-06-16 15:04:06'),
(176, 'App\\Models\\User', 3, 'myapptoken', '12728b95b4baf272457d0bc292cc1abd97b1c9d7c9cf92eda9445db3ce8667d7', '[\"*\"]', NULL, NULL, '2025-06-16 15:07:50', '2025-06-16 15:07:50'),
(177, 'App\\Models\\User', 3, 'myapptoken', 'dd28e71aa5c39a3146b388d54d9c7c74fa9e870cad09c0b53a92baf84b7acf9e', '[\"*\"]', NULL, NULL, '2025-06-16 15:09:29', '2025-06-16 15:09:29'),
(178, 'App\\Models\\User', 3, 'myapptoken', '86c2dbef8cbf27b94c85dafa08faab1697c5ed7a7e132c82121867cc1c5f699e', '[\"*\"]', NULL, NULL, '2025-06-16 15:13:38', '2025-06-16 15:13:38'),
(179, 'App\\Models\\User', 3, 'myapptoken', 'f1bb4d22bec6ee1777c71cae55feeb06873a2f547218c3a49c86e25ccf588639', '[\"*\"]', NULL, NULL, '2025-06-16 15:15:52', '2025-06-16 15:15:52'),
(180, 'App\\Models\\User', 3, 'myapptoken', '57e3c05d246970667fdc97b67d6d69b192a8523d8e4d1f20c5f03b99bd5afb4c', '[\"*\"]', NULL, NULL, '2025-06-16 15:19:24', '2025-06-16 15:19:24'),
(181, 'App\\Models\\User', 3, 'myapptoken', '5c11e71ed2f503df7e2f6e385606ad93849f0e728644a6fd7d0f5bf060fdd0ec', '[\"*\"]', NULL, NULL, '2025-06-16 15:23:01', '2025-06-16 15:23:01'),
(182, 'App\\Models\\User', 3, 'myapptoken', '126ea7fb84c7477923f57a16e71185ef5f6e434f7946832f46fce579883e3268', '[\"*\"]', NULL, NULL, '2025-06-16 15:28:53', '2025-06-16 15:28:53'),
(183, 'App\\Models\\User', 3, 'myapptoken', '51cb3356781a0233b66d63d46cff06472fd4755874d4a1602e56e202f5149f42', '[\"*\"]', NULL, NULL, '2025-06-16 15:31:47', '2025-06-16 15:31:47'),
(184, 'App\\Models\\User', 3, 'myapptoken', '89fefc45d382dee3f856cfebbacc86538f182ad77e709a4fb14f70bac3f79d00', '[\"*\"]', NULL, NULL, '2025-06-16 15:32:10', '2025-06-16 15:32:10'),
(185, 'App\\Models\\User', 3, 'myapptoken', '7f50fa248df4587623734ae32b68a237f15bdd7872b21547ccff26b725a908f6', '[\"*\"]', NULL, NULL, '2025-06-16 15:45:29', '2025-06-16 15:45:29'),
(186, 'App\\Models\\User', 3, 'myapptoken', '159fa9399b039feaa124eaef4aa61331410aa8f7137bf83a4204d979e96e1ce6', '[\"*\"]', NULL, NULL, '2025-06-16 15:48:50', '2025-06-16 15:48:50'),
(187, 'App\\Models\\Admin', 2, 'myapptoken', 'cdb577bd8603b468b1cccc0d930f5fd5cc0196266620e3bb22dcfb89739a25ee', '[\"*\"]', NULL, NULL, '2025-06-16 15:50:35', '2025-06-16 15:50:35'),
(188, 'App\\Models\\Admin', 2, 'myapptoken', 'b0c6cca62f61de74e14c5fae173b223f1faa9b2c75df41f3101fc05066c9bf10', '[\"*\"]', NULL, NULL, '2025-06-16 16:11:19', '2025-06-16 16:11:19'),
(189, 'App\\Models\\Admin', 2, 'myapptoken', 'e476cc2fdc53fa7fa530b01ae43ae82fc2f93d3622bc552e8cfd9179d6696428', '[\"*\"]', NULL, NULL, '2025-06-16 19:30:09', '2025-06-16 19:30:09'),
(190, 'App\\Models\\Admin', 2, 'myapptoken', 'c7d9169410e7ad76ddb7ac60b09217ea794bfcfce6f3cf3cf542e46e5d46d481', '[\"*\"]', NULL, NULL, '2025-06-16 19:30:19', '2025-06-16 19:30:19'),
(191, 'App\\Models\\Admin', 2, 'myapptoken', 'a79491b8c71f63fa95f790bf200f32c2ee80cc1371543a04b65428112f926f6b', '[\"*\"]', NULL, NULL, '2025-06-17 11:13:23', '2025-06-17 11:13:23'),
(192, 'App\\Models\\User', 3, 'myapptoken', '209d65adb723f890a50941cf39a1198876fbb74368a7b6afe30a26968900d9b7', '[\"*\"]', NULL, NULL, '2025-06-17 12:48:33', '2025-06-17 12:48:33'),
(193, 'App\\Models\\Admin', 2, 'myapptoken', 'aa12d64fe2e259d7e665b1e39b51da4f31f1a2e6250f45676d2b1fb65391595e', '[\"*\"]', NULL, NULL, '2025-06-17 20:55:40', '2025-06-17 20:55:40'),
(194, 'App\\Models\\Admin', 2, 'myapptoken', 'e00b70ce7c6cc130456e9fa3fbd55871cbcf112243b57f1828e27ed6bd888542', '[\"*\"]', NULL, NULL, '2025-06-18 09:08:54', '2025-06-18 09:08:54'),
(195, 'App\\Models\\User', 3, 'myapptoken', '6e5a5588c0e883711e0425602486ffa1b44559d8afaf52d3c3a803750e9f39cf', '[\"*\"]', NULL, NULL, '2025-06-18 11:31:55', '2025-06-18 11:31:55'),
(196, 'App\\Models\\User', 3, 'myapptoken', '77313c5bb7bde0668b836e2ef0082a1e6a7cccaee03916c7471bef8cdd85c674', '[\"*\"]', NULL, NULL, '2025-06-18 11:32:11', '2025-06-18 11:32:11'),
(197, 'App\\Models\\Admin', 2, 'myapptoken', 'a26aae1cc283b9a0f134dc5560d5157d05503c21d30c7e180cc7222e23e37215', '[\"*\"]', NULL, NULL, '2025-06-18 11:32:30', '2025-06-18 11:32:30'),
(198, 'App\\Models\\Admin', 2, 'myapptoken', '17405548986bad1c5e8a7550981bb2ab5ec664ffd52203474a2dc97fed8edd86', '[\"*\"]', NULL, NULL, '2025-06-18 11:47:28', '2025-06-18 11:47:28'),
(199, 'App\\Models\\User', 3, 'myapptoken', '1673d704a73f5bbb55f0b37aa415360a387866864136cb3095cae53806f07b82', '[\"*\"]', NULL, NULL, '2025-06-18 16:57:05', '2025-06-18 16:57:05'),
(200, 'App\\Models\\User', 3, 'myapptoken', '3dac4e16ec6d6bc16dc7a1a8ffefcb6753ba272710374255f44e5c7428367695', '[\"*\"]', NULL, NULL, '2025-06-18 17:00:20', '2025-06-18 17:00:20'),
(201, 'App\\Models\\User', 3, 'myapptoken', '952ecfb182ce972ac682632a73147279339f2086e61c94f9c4172db21a7c9363', '[\"*\"]', NULL, NULL, '2025-06-18 17:07:54', '2025-06-18 17:07:54'),
(202, 'App\\Models\\User', 3, 'myapptoken', '8e91c753e1a95ff63c9debd81af89a736a86ade5e873e5f5fd24e9d748ef5e97', '[\"*\"]', NULL, NULL, '2025-06-18 17:09:23', '2025-06-18 17:09:23'),
(203, 'App\\Models\\User', 3, 'myapptoken', 'a3cf087571ef1ca3731757e64b5c960e0bd99dcced2ceb4a9f25f7b9dd755676', '[\"*\"]', NULL, NULL, '2025-06-18 17:21:43', '2025-06-18 17:21:43'),
(204, 'App\\Models\\Admin', 2, 'adminToken', '8b6dbba6a857a81c3e2764fe9fb8f12457d4a845af6dfea8e3b33028a2f2d18b', '[\"*\"]', NULL, NULL, '2025-06-18 17:29:28', '2025-06-18 17:29:28'),
(205, 'App\\Models\\User', 3, 'myapptoken', '2450b2485edfd958c0c195a3b473440919c9f8c242da186508a69e1a43fd1f14', '[\"*\"]', NULL, NULL, '2025-06-18 17:31:00', '2025-06-18 17:31:00'),
(206, 'App\\Models\\Admin', 2, 'adminToken', 'f71d68ec6454cdf38208501bc500c6a28ab6efbb9b2b87d10c2e662804956837', '[\"*\"]', NULL, NULL, '2025-06-18 17:37:49', '2025-06-18 17:37:49'),
(207, 'App\\Models\\User', 3, 'myapptoken', '641df15ec810cc96ad571a8a5a200a0e1992b94aae9684fb88e5c490b410ccba', '[\"*\"]', NULL, NULL, '2025-06-18 17:58:24', '2025-06-18 17:58:24'),
(208, 'App\\Models\\User', 3, 'myapptoken', '50e7f63ba492138db9a1d63b8cce6f223f65166645c56555fbc964e71771d2b5', '[\"*\"]', NULL, NULL, '2025-06-18 18:15:02', '2025-06-18 18:15:02'),
(209, 'App\\Models\\Admin', 2, 'adminToken', '041be1d9bef7115b566dee026727f1ace6cfac8b01fc474999a7ec8fb1dea5ff', '[\"*\"]', NULL, NULL, '2025-06-18 18:19:56', '2025-06-18 18:19:56'),
(210, 'App\\Models\\Admin', 2, 'adminToken', '2e859ae7755621d424ec500032716c6224929767cd88b62004cf04c77820688d', '[\"*\"]', NULL, NULL, '2025-06-19 09:49:24', '2025-06-19 09:49:24'),
(211, 'App\\Models\\Admin', 2, 'adminToken', '3232fcc4386b9157a62556f8b927188540dc945295e97e952a06c1bda77b1a49', '[\"*\"]', NULL, NULL, '2025-06-19 09:49:27', '2025-06-19 09:49:27'),
(212, 'App\\Models\\User', 3, 'myapptoken', '346d1750ed26547edf6f287fb245cf50194a34141dfbb00fc5ba9e81917ff639', '[\"*\"]', NULL, NULL, '2025-06-19 09:51:21', '2025-06-19 09:51:21'),
(213, 'App\\Models\\Admin', 2, 'adminToken', '91cbe652a0ff1f25fc7b0ed98dac2287e3dd7c8d86bb6368afe2d2bd0b8ffd5c', '[\"*\"]', NULL, NULL, '2025-06-19 09:56:04', '2025-06-19 09:56:04'),
(214, 'App\\Models\\User', 3, 'myapptoken', '507f370a5e6388596ab14cfc5b3bffe91be8742678edd16692170acfe7997fff', '[\"*\"]', NULL, NULL, '2025-06-19 10:02:00', '2025-06-19 10:02:00'),
(215, 'App\\Models\\User', 3, 'myapptoken', '4e6786351d11aec897db4cb98a5a12c1b5794ddf19cf05c75961dddda98e9573', '[\"*\"]', NULL, NULL, '2025-06-20 10:33:34', '2025-06-20 10:33:34'),
(216, 'App\\Models\\User', 3, 'myapptoken', '666316ceb9d9634eb652e9c65a3c70b27e4bc2608a32dea290820cd15d90ed58', '[\"*\"]', NULL, NULL, '2025-06-20 11:02:56', '2025-06-20 11:02:56'),
(217, 'App\\Models\\Admin', 2, 'adminToken', 'dfa55e02c37af691860cfb25e619e612c3a0a693bb1ddf3a703a6bec82d5fca9', '[\"*\"]', NULL, NULL, '2025-06-20 12:19:03', '2025-06-20 12:19:03'),
(218, 'App\\Models\\Admin', 2, 'adminToken', '14bd5c9442f9c6a2937369f501a3ef97905c8ec2abc1e1a728cef3e53063260d', '[\"*\"]', NULL, NULL, '2025-06-20 16:18:35', '2025-06-20 16:18:35'),
(219, 'App\\Models\\Admin', 2, 'adminToken', '58c7a787a111563af96cfd49afe9ce04097aa7e4383159ff8ec02a421284809f', '[\"*\"]', NULL, NULL, '2025-06-20 16:18:37', '2025-06-20 16:18:37'),
(220, 'App\\Models\\User', 3, 'myapptoken', 'ff179b807e6ffa073c26ba82850053fee6c4d57890a0cc4d5b208adb9961dec8', '[\"*\"]', NULL, NULL, '2025-06-20 16:18:46', '2025-06-20 16:18:46'),
(221, 'App\\Models\\User', 3, 'myapptoken', '3a46d6b09a7eca74ccb088e7408147c9b08e12c67973f63a2c079e7c05225a0e', '[\"*\"]', NULL, NULL, '2025-06-20 16:35:41', '2025-06-20 16:35:41'),
(222, 'App\\Models\\User', 3, 'myapptoken', '886b17c3ce2317ae4d87bdefa43ad2690ea57620ad97e6a3a0df7440f09a95ff', '[\"*\"]', NULL, NULL, '2025-06-20 16:35:45', '2025-06-20 16:35:45'),
(223, 'App\\Models\\User', 3, 'myapptoken', 'de52c4b489a763270533c52954276f134115df9cc83f48088a6d0a9676644356', '[\"*\"]', NULL, NULL, '2025-06-20 16:37:24', '2025-06-20 16:37:24'),
(224, 'App\\Models\\User', 3, 'myapptoken', '9f314bdd71ae932504917c6c8cae763883e1ea21f4ecac27e07fb92bc3025997', '[\"*\"]', NULL, NULL, '2025-06-20 16:40:49', '2025-06-20 16:40:49'),
(225, 'App\\Models\\Admin', 2, 'adminToken', 'be1b63a17b983791520ab5bd431c6940bd21cb3883cab900d9b52eff19d1c42b', '[\"*\"]', NULL, NULL, '2025-06-20 16:41:24', '2025-06-20 16:41:24'),
(226, 'App\\Models\\User', 3, 'myapptoken', '391d6e78124efcb5f67dd96850009700dce4e7aa48162e281dfd3b8982ca0d1a', '[\"*\"]', NULL, NULL, '2025-06-20 16:43:51', '2025-06-20 16:43:51'),
(227, 'App\\Models\\User', 3, 'myapptoken', 'e25e44beb75ea67759d57584fb4e3fa554cb0608d786f739eb5d17ff6f4f7247', '[\"*\"]', NULL, NULL, '2025-06-20 16:47:53', '2025-06-20 16:47:53'),
(228, 'App\\Models\\Admin', 2, 'adminToken', 'a97c08b2c8d50fff72d582999928bad8e03ad1ef5b1d47250833ba0eb88ce77c', '[\"*\"]', NULL, NULL, '2025-06-20 16:48:01', '2025-06-20 16:48:01'),
(229, 'App\\Models\\Admin', 2, 'adminToken', '87b0f3ce6b05cecc9d7c6c8147e4d4471716b885057bf46643bca5109b9f534f', '[\"*\"]', NULL, NULL, '2025-06-20 17:58:19', '2025-06-20 17:58:19'),
(230, 'App\\Models\\User', 3, 'myapptoken', '54a5a93d3d0d4acc5851ece09113db345618e3a7b170b104a3b64245496f7f11', '[\"*\"]', NULL, NULL, '2025-06-20 18:00:21', '2025-06-20 18:00:21'),
(231, 'App\\Models\\Admin', 2, 'adminToken', '95dc77c6ab617a0c5104c12d0b78538b940a1dc348c8c222c6b845672a3639ad', '[\"*\"]', NULL, NULL, '2025-06-20 18:01:19', '2025-06-20 18:01:19'),
(232, 'App\\Models\\Admin', 2, 'adminToken', '985e2da4cdc79e924d8e707e4737b182fbc7da29f48e33045a7d9ee7c747a77e', '[\"*\"]', NULL, NULL, '2025-06-21 12:04:00', '2025-06-21 12:04:00'),
(233, 'App\\Models\\User', 3, 'myapptoken', '2afad16d72a308c2db0ef7b70123ffd83430899c39a6df385725d0394a085e93', '[\"*\"]', NULL, NULL, '2025-06-21 12:14:51', '2025-06-21 12:14:51'),
(234, 'App\\Models\\User', 3, 'myapptoken', '3c07fb22899b99a1cdc2075c50ad03d4f2719791ab9ef9e898634a34a90cd4b5', '[\"*\"]', NULL, NULL, '2025-06-21 12:15:32', '2025-06-21 12:15:32'),
(235, 'App\\Models\\User', 3, 'myapptoken', 'a978251a7e2cbc999dc52f92e7fae1ca7dc37fe65438ef6b07b52cc64b94215c', '[\"*\"]', NULL, NULL, '2025-06-21 12:58:49', '2025-06-21 12:58:49'),
(236, 'App\\Models\\Admin', 2, 'adminToken', 'faa13072f0e786f330f5ce040b1a722c4b208b08fe29363c33c374b844bb9e30', '[\"*\"]', NULL, NULL, '2025-06-21 12:59:32', '2025-06-21 12:59:32'),
(237, 'App\\Models\\Admin', 2, 'adminToken', '7007984875d2516180688b147fe9c998483c2df2848175fb9b5e5a62e5b48a10', '[\"*\"]', NULL, NULL, '2025-06-21 23:29:39', '2025-06-21 23:29:39'),
(238, 'App\\Models\\Admin', 2, 'adminToken', 'd59a6bc10a7c1aeff5aa3c003fa59bb1c76ab692a4e58c189510e63de3245a7c', '[\"*\"]', NULL, NULL, '2025-06-22 12:51:04', '2025-06-22 12:51:04'),
(239, 'App\\Models\\User', 3, 'myapptoken', '6b6691aa82a82e4f156784e59d32d69352d506b3f7c4577aab5b6eb50be118e5', '[\"*\"]', NULL, NULL, '2025-06-22 12:51:31', '2025-06-22 12:51:31'),
(240, 'App\\Models\\User', 3, 'myapptoken', 'efcfee59a6f4103e7ef28d821882dfcf2261ae8c593d1886ba6f058ed14d57ea', '[\"*\"]', NULL, NULL, '2025-06-25 13:41:26', '2025-06-25 13:41:26'),
(241, 'App\\Models\\User', 3, 'myapptoken', 'd532f12c4d1d59479055b1afc1b58f0a575dd22cb2ca225099a369beb761fd49', '[\"*\"]', NULL, NULL, '2025-06-25 13:47:13', '2025-06-25 13:47:13'),
(242, 'App\\Models\\Admin', 2, 'adminToken', 'cb71a6fa8b7e7f6b89db943119e2614abb0447f2a0844cec79290ef5befb6d2d', '[\"*\"]', NULL, NULL, '2025-06-25 13:47:51', '2025-06-25 13:47:51'),
(243, 'App\\Models\\User', 3, 'myapptoken', 'e631fa833cec4cb2d7ac2c7760c821e23b492f4fd9d0a72013e8b96c94b08a35', '[\"*\"]', NULL, NULL, '2025-06-25 15:05:08', '2025-06-25 15:05:08'),
(244, 'App\\Models\\Admin', 2, 'adminToken', '1adfeae5d463ea23b6731c243ff6daddd29786eed019699a20e4d4d9e9e69388', '[\"*\"]', NULL, NULL, '2025-06-25 15:06:08', '2025-06-25 15:06:08'),
(245, 'App\\Models\\Admin', 2, 'adminToken', 'cd9881d3e4026fcb2034234df30c602ecc565b8f76c4f8ff2d67bf059d914df7', '[\"*\"]', NULL, NULL, '2025-06-25 17:15:24', '2025-06-25 17:15:24'),
(246, 'App\\Models\\User', 3, 'myapptoken', 'f6951eec5c1faa70e90eaf321421b74851bc783bca7e5c5af790b01456bff401', '[\"*\"]', NULL, NULL, '2025-06-25 17:16:10', '2025-06-25 17:16:10'),
(247, 'App\\Models\\User', 3, 'myapptoken', '29dd7566e0f596e1552bbccf486d08412203a86f26dcb70cbb511f162b61989b', '[\"*\"]', NULL, NULL, '2025-06-25 17:16:12', '2025-06-25 17:16:12'),
(248, 'App\\Models\\User', 3, 'myapptoken', 'ab2496d5018cf3dc70698aea4599cba718406f7e625d5fd0f96971658749360c', '[\"*\"]', NULL, NULL, '2025-06-25 22:35:49', '2025-06-25 22:35:49'),
(249, 'App\\Models\\User', 3, 'myapptoken', '18bccfd631f912accdb4ab907591d784772e28908ddf66bbad8f774b573317dd', '[\"*\"]', NULL, NULL, '2025-06-25 22:35:51', '2025-06-25 22:35:51'),
(250, 'App\\Models\\Admin', 2, 'adminToken', '29cf80e94c88520d1c8770eac80cabd4014522332a9a1a8279e87bbd04f99f15', '[\"*\"]', NULL, NULL, '2025-06-25 22:39:47', '2025-06-25 22:39:47'),
(251, 'App\\Models\\User', 3, 'myapptoken', '81c69804e062b24d07a0ff33e4fce2f2568648e36db2163fc8c5a900d9c04df7', '[\"*\"]', NULL, NULL, '2025-06-25 23:12:38', '2025-06-25 23:12:38'),
(252, 'App\\Models\\User', 3, 'myapptoken', '94288aac97e5c496997d481522f8d894b7a670167b61bc74524015e7d04a9236', '[\"*\"]', NULL, NULL, '2025-06-25 23:12:40', '2025-06-25 23:12:40'),
(253, 'App\\Models\\Admin', 2, 'adminToken', 'a78340387044f8328889ffa53a176f9f884ccf63a699558fe6c4d21141a7618c', '[\"*\"]', NULL, NULL, '2025-06-25 23:13:54', '2025-06-25 23:13:54'),
(254, 'App\\Models\\Admin', 2, 'adminToken', '3c16d2a1b0fb65453d53007c4d1b2169f886baef26ded521de14a2e0d670bd39', '[\"*\"]', NULL, NULL, '2025-06-26 09:05:21', '2025-06-26 09:05:21'),
(255, 'App\\Models\\User', 3, 'myapptoken', '544ac58eeccfbba51abc2e47a9aeb2c647198dea92d825e22622d0a58b452128', '[\"*\"]', NULL, NULL, '2025-06-26 09:05:34', '2025-06-26 09:05:34'),
(256, 'App\\Models\\User', 3, 'myapptoken', '1a6c9f641f0430497bae7c766dd22eea8c1cd117913b8bdff209fd37f9b64633', '[\"*\"]', NULL, NULL, '2025-06-26 09:31:24', '2025-06-26 09:31:24'),
(257, 'App\\Models\\Admin', 2, 'adminToken', '2b2feac7780b0ea4a2bbb7f23dc686e4ac6896a9d551253353ce5eee840b964a', '[\"*\"]', NULL, NULL, '2025-06-26 09:46:44', '2025-06-26 09:46:44'),
(258, 'App\\Models\\User', 3, 'myapptoken', 'f637d87dd41eb8709735263c258e941a960c1a4142f7c682f46c8dc3799169fc', '[\"*\"]', NULL, NULL, '2025-06-26 10:29:08', '2025-06-26 10:29:08'),
(259, 'App\\Models\\User', 3, 'myapptoken', '74c32c39c8ec70ee1761bc2c47c8c5f56a854318afd0da6578946519827ec496', '[\"*\"]', NULL, NULL, '2025-06-26 10:29:10', '2025-06-26 10:29:10'),
(260, 'App\\Models\\Admin', 2, 'adminToken', '07b82e60d626d6ef3d5f73d0f6fc6d17c8e86e1f96359cd67db49eef3effa856', '[\"*\"]', NULL, NULL, '2025-06-26 10:31:17', '2025-06-26 10:31:17'),
(261, 'App\\Models\\User', 3, 'myapptoken', '49326191cc0ffe51d238ac7f02c2b29adc0434d0f78dedc8c9ce34f1e35a2ccd', '[\"*\"]', NULL, NULL, '2025-07-04 17:52:21', '2025-07-04 17:52:21'),
(262, 'App\\Models\\User', 3, 'myapptoken', 'ffca3c1d3681fcea357cf70fcacf582fa9143f54b69d4c4eaf7731b909b1e9ef', '[\"*\"]', NULL, NULL, '2025-07-04 18:09:24', '2025-07-04 18:09:24'),
(263, 'App\\Models\\Admin', 2, 'adminToken', '1ce3d940cd1b54a23df1c1399ba74f90df8d266729908ccee46f843c5872150e', '[\"*\"]', NULL, NULL, '2025-07-04 18:10:04', '2025-07-04 18:10:04');

-- --------------------------------------------------------

--
-- Table structure for table `rentals`
--

CREATE TABLE `rentals` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `rental_date` date NOT NULL,
  `return_date` date NOT NULL,
  `price` float NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `car_id` bigint(20) UNSIGNED NOT NULL,
  `paid` tinyint(1) DEFAULT 0,
  `paid_amount` decimal(10,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `rentals`
--

INSERT INTO `rentals` (`id`, `rental_date`, `return_date`, `price`, `user_id`, `car_id`, `paid`, `paid_amount`) VALUES
(37, '2025-06-17', '2025-06-20', 1800, 3, 20, 0, 0.00),
(45, '2025-06-18', '2025-06-20', 1200, 3, 20, 1, 0.00),
(48, '2025-06-20', '2025-06-21', 400, 3, 31, 0, 0.00),
(49, '2025-06-21', '2025-06-22', 600, 3, 20, 1, 0.00),
(52, '2025-06-26', '2025-06-27', 400, 3, 31, 0, 0.00),
(53, '2025-06-26', '2025-06-28', 1200, 3, 20, 1, 0.00),
(54, '2025-06-26', '2025-06-28', 800, 3, 31, 0, 0.00);

-- --------------------------------------------------------

--
-- Table structure for table `sells`
--

CREATE TABLE `sells` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `car_id` bigint(20) UNSIGNED NOT NULL,
  `purchase_date` date NOT NULL,
  `price` double NOT NULL,
  `paid` tinyint(1) DEFAULT 0,
  `payment_date` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sells`
--

INSERT INTO `sells` (`id`, `user_id`, `car_id`, `purchase_date`, `price`, `paid`, `payment_date`) VALUES
(40, 3, 28, '2025-06-19', 70000, 1, NULL),
(41, 3, 30, '2025-06-19', 80000, 0, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `firstname` varchar(255) NOT NULL,
  `lastname` varchar(255) NOT NULL,
  `telephone` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `firstname`, `lastname`, `telephone`, `email`, `password`) VALUES
(3, 'Ahmed', 'idmachiche', '0659560606', 'hmish.idmachiche@gmail.com', '$2y$12$6U0av2otttzRQb5K7OdeiO53pQWEimsmJi3asyFG9qff2D5pYdgDC');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cars`
--
ALTER TABLE `cars`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_resets`
--
ALTER TABLE `password_resets`
  ADD KEY `password_resets_email_index` (`email`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `password_reset_tokens_email_index` (`email`);

--
-- Indexes for table `pending_payments`
--
ALTER TABLE `pending_payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pending_payments_user_id_foreign` (`user_id`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `rentals`
--
ALTER TABLE `rentals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `rentals_user_id_foreign` (`user_id`),
  ADD KEY `rentals_car_id_foreign` (`car_id`);

--
-- Indexes for table `sells`
--
ALTER TABLE `sells`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sells_user_id_foreign` (`user_id`),
  ADD KEY `sells_car_id_foreign` (`car_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `cars`
--
ALTER TABLE `cars`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pending_payments`
--
ALTER TABLE `pending_payments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=264;

--
-- AUTO_INCREMENT for table `rentals`
--
ALTER TABLE `rentals`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=56;

--
-- AUTO_INCREMENT for table `sells`
--
ALTER TABLE `sells`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `pending_payments`
--
ALTER TABLE `pending_payments`
  ADD CONSTRAINT `pending_payments_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `rentals`
--
ALTER TABLE `rentals`
  ADD CONSTRAINT `rentals_car_id_foreign` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `rentals_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `sells`
--
ALTER TABLE `sells`
  ADD CONSTRAINT `sells_car_id_foreign` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `sells_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
