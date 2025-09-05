-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 30, 2025 at 02:10 PM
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
-- Database: `cyber_insurance`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('SUPER_ADMIN','FINANCE_MANAGER','SUPPORT_MANAGER','IT_MANAGER','CLIENT_ADMIN') NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_on` datetime(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `name`, `email`, `password`, `role`, `is_active`, `created_at`, `updated_on`) VALUES
(1, 'Super Admin', 'admin@lexirating.com', 'admin123', 'SUPER_ADMIN', 1, '2025-07-11 05:11:28', '2025-07-11 10:42:57.6'),
(14, 'Finance Manager', 'finance@lexirating.com', 'finance123', 'FINANCE_MANAGER', 1, '2025-08-05 04:54:54', '2025-08-26 12:29:20.0'),
(15, 'IT Manager', 'it@lexirating.com', 'lexiit123', 'IT_MANAGER', 1, '2025-08-05 05:14:34', '2025-08-25 16:34:56.0'),
(16, 'Support Manager', 'support@lexirating.com', 'support123', 'SUPPORT_MANAGER', 1, '2025-08-06 05:08:43', '2025-08-23 11:59:01.0');

-- --------------------------------------------------------

--
-- Table structure for table `assessments`
--

CREATE TABLE `assessments` (
  `id` int(11) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `unique_id` varchar(255) NOT NULL,
  `assessment_type` varchar(100) DEFAULT NULL,
  `assessment_score` int(11) DEFAULT NULL,
  `want_penetraster` tinyint(1) DEFAULT 0,
  `assessment_file_url` text DEFAULT NULL,
  `vulnerability_data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`vulnerability_data`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Stand-in structure for view `assessment_summary`
-- (See below for the actual view)
--
CREATE TABLE `assessment_summary` (
`unique_id` varchar(255)
,`user_id` varchar(255)
,`email` varchar(255)
,`company_name` varchar(100)
,`assessment_type` varchar(100)
,`assessment_score` int(11)
,`security_rating` int(11)
,`total_loss` decimal(15,2)
,`risk_rating` varchar(50)
,`created_at` timestamp
);

-- --------------------------------------------------------

--
-- Table structure for table `business_questions`
--

CREATE TABLE `business_questions` (
  `id` int(11) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `unique_id` varchar(255) NOT NULL,
  `step_completed` varchar(50) DEFAULT NULL,
  `name` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `company_name` varchar(100) DEFAULT NULL,
  `country` varchar(50) DEFAULT NULL,
  `region` varchar(50) DEFAULT NULL,
  `primary_industry` varchar(100) DEFAULT NULL,
  `employee_count` varchar(30) DEFAULT NULL,
  `annual_revenue` varchar(30) DEFAULT NULL,
  `revenue_2023` varchar(30) DEFAULT NULL,
  `revenue_2022` varchar(30) DEFAULT NULL,
  `cybersecurity_budget` decimal(15,2) DEFAULT NULL,
  `regulations` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`regulations`)),
  `ccpa` varchar(30) DEFAULT NULL,
  `bipa` varchar(30) DEFAULT NULL,
  `gdpr` varchar(30) DEFAULT NULL,
  `uk_ico` varchar(30) DEFAULT NULL,
  `opc_ca` varchar(30) DEFAULT NULL,
  `nydfs_part_500` varchar(30) DEFAULT NULL,
  `nydfs_revenue` varchar(30) DEFAULT NULL,
  `nydfs_emp` varchar(30) DEFAULT NULL,
  `personal_records` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`personal_records`)),
  `recent_breach` varchar(30) DEFAULT NULL,
  `incident_count` varchar(30) DEFAULT NULL,
  `primary_cause` varchar(50) DEFAULT NULL,
  `data_exposed` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`data_exposed`)),
  `records_exposed` varchar(30) DEFAULT NULL,
  `incident_fixed` varchar(30) DEFAULT NULL,
  `has_insurance` varchar(30) DEFAULT NULL,
  `insurance_carrier` varchar(100) DEFAULT NULL,
  `insurance_coverage` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`insurance_coverage`)),
  `requested_coverage` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`requested_coverage`)),
  `existing_deductibles` varchar(30) DEFAULT NULL,
  `pii_records` varchar(30) DEFAULT NULL,
  `pii_records_exposed` varchar(30) DEFAULT NULL,
  `pci_records` varchar(30) DEFAULT NULL,
  `pci_records_exposed` varchar(30) DEFAULT NULL,
  `phi_records` varchar(30) DEFAULT NULL,
  `phi_records_exposed` varchar(30) DEFAULT NULL,
  `bil_coverage_amount` varchar(30) DEFAULT NULL,
  `bil_income_profit_cover` varchar(30) DEFAULT NULL,
  `bil_income_profit_deductible` varchar(30) DEFAULT NULL,
  `bil_contingent_loss_cover` varchar(30) DEFAULT NULL,
  `bil_contingent_loss_deductible` varchar(30) DEFAULT NULL,
  `bil_continuing_expense_cover` varchar(30) DEFAULT NULL,
  `bil_continuing_expense_deductible` varchar(30) DEFAULT NULL,
  `irc_coverage_amount` varchar(30) DEFAULT NULL,
  `irc_deductible_amount` varchar(30) DEFAULT NULL,
  `plc_coverage_amount` varchar(30) DEFAULT NULL,
  `plc_deductible_amount` varchar(30) DEFAULT NULL,
  `plc_regulatory_fines_cover` varchar(30) DEFAULT NULL,
  `plc_regulatory_penalties_cover` varchar(30) DEFAULT NULL,
  `plc_legal_expenses_cover` varchar(30) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `clients`
--

CREATE TABLE `clients` (
  `id` int(11) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `project_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(100) NOT NULL,
  `role` enum('client_admin','client_developer','client_finance','') NOT NULL DEFAULT 'client_admin',
  `phone_number` varchar(50) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `clients`
--

INSERT INTO `clients` (`id`, `full_name`, `project_name`, `email`, `password`, `role`, `phone_number`, `address`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Sarthak Jakhmola', 'Lexi Rating', 'sarthaksj1999@gmail.com', 'k0L*jlT5M6XO', 'client_admin', '+917015448789', '37/2 Vashist Nagar, Ambala Cantt', 1, '2025-08-20 05:02:25', '2025-08-26 11:04:42'),
(2, 'Ashutosh', 'Lexi Rating', 'ashutosh@gmail.com', 'Baa0ZsXl3ICS', 'client_developer', '9898767678', '60 Rana Complex, Ambala Cantt', 1, '2025-08-20 05:04:34', '2025-08-20 05:04:34'),
(3, 'Ravi', 'Wordpress', 'ravi96@gmail.com', '2BDY*9XG47Ev', 'client_admin', '9896765678', '102, Shahbad, Ambala Cantt', 1, '2025-08-20 08:08:42', '2025-08-20 08:08:42'),
(6, 'Neeru', 'Wordpress', 'neeru@gmail.com', 'neeru1234', 'client_developer', '+919895654878', 'Saha, Ambala Cantt', 1, '2025-08-26 06:45:44', '2025-08-26 07:35:15');

-- --------------------------------------------------------

--
-- Table structure for table `client_purchases`
--

CREATE TABLE `client_purchases` (
  `id` int(11) NOT NULL,
  `client_id` int(11) NOT NULL,
  `plan_type` enum('starter','professional','enterprise') NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `tokens_purchased` int(11) NOT NULL,
  `purchase_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `payment_method` varchar(50) DEFAULT NULL,
  `transaction_id` varchar(255) DEFAULT NULL,
  `status` enum('pending','completed','failed','refunded') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `client_purchases`
--

INSERT INTO `client_purchases` (`id`, `client_id`, `plan_type`, `amount`, `tokens_purchased`, `purchase_date`, `payment_method`, `transaction_id`, `status`, `created_at`, `updated_at`) VALUES
(2, 1, 'enterprise', 799.00, 200000, '2025-08-20 05:40:53', NULL, NULL, 'completed', '2025-08-20 05:40:53', '2025-08-20 05:58:31'),
(3, 1, 'starter', 99.00, 10000, '2025-08-20 11:56:47', NULL, NULL, 'pending', '2025-08-20 11:56:47', '2025-08-20 11:56:47'),
(4, 3, 'starter', 99.00, 10000, '2025-08-22 04:32:55', NULL, NULL, 'completed', '2025-08-22 04:32:55', '2025-08-22 04:48:18'),
(5, 3, 'professional', 299.00, 50000, '2025-08-26 07:39:41', NULL, NULL, 'completed', '2025-08-26 07:39:41', '2025-08-26 07:40:35'),
(6, 3, 'enterprise', 799.00, 200000, '2025-08-26 07:59:43', NULL, NULL, 'pending', '2025-08-26 07:59:43', '2025-08-26 07:59:43');

-- --------------------------------------------------------

--
-- Table structure for table `client_tokens`
--

CREATE TABLE `client_tokens` (
  `id` int(11) NOT NULL,
  `client_id` int(11) NOT NULL,
  `plan_type` enum('starter','professional','enterprise') NOT NULL,
  `total_tokens` int(11) NOT NULL DEFAULT 0,
  `used_tokens` int(11) NOT NULL DEFAULT 0,
  `reset_date` date NOT NULL,
  `last_used` timestamp NULL DEFAULT NULL,
  `status` enum('active','expired','suspended') NOT NULL DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `client_tokens`
--

INSERT INTO `client_tokens` (`id`, `client_id`, `plan_type`, `total_tokens`, `used_tokens`, `reset_date`, `last_used`, `status`, `created_at`, `updated_at`) VALUES
(2, 1, 'enterprise', 200000, 90000, '2025-09-19', NULL, 'active', '2025-08-20 05:42:29', '2025-08-23 05:59:35'),
(3, 3, 'professional', 60000, 9090, '2025-09-25', NULL, 'active', '2025-08-22 04:48:18', '2025-08-26 07:40:35');

-- --------------------------------------------------------

--
-- Table structure for table `contact_pen_test`
--

CREATE TABLE `contact_pen_test` (
  `id` int(11) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `unique_id` varchar(255) NOT NULL,
  `apk_or_ipa` enum('Yes','No') NOT NULL,
  `company_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `software_url` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `invoices`
--

CREATE TABLE `invoices` (
  `id` bigint(20) NOT NULL,
  `client_id` bigint(20) NOT NULL,
  `payment_id` bigint(20) DEFAULT NULL,
  `invoice_number` varchar(100) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'draft',
  `generated_date` date NOT NULL,
  `due_date` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `invoices`
--

INSERT INTO `invoices` (`id`, `client_id`, `payment_id`, `invoice_number`, `amount`, `status`, `generated_date`, `due_date`, `created_at`, `updated_at`) VALUES
(2, 1, 2, 'INV-1755668453314-1', 799.00, 'paid', '2025-08-20', '2025-09-19', '2025-08-20 05:40:53', '2025-08-20 05:42:29'),
(3, 1, 3, 'INV-1755691007087-1', 99.00, 'cancelled', '2025-08-20', '2025-09-19', '2025-08-20 11:56:47', '2025-08-20 11:57:18'),
(4, 3, 4, 'INV-1755837175656-3', 99.00, 'paid', '2025-08-22', '2025-09-21', '2025-08-22 04:32:55', '2025-08-22 04:48:18'),
(5, 3, 5, 'INV-1756193981677-3', 299.00, 'paid', '2025-08-26', '2025-09-25', '2025-08-26 07:39:41', '2025-08-26 07:40:35'),
(6, 3, 6, 'INV-1756195183948-3', 799.00, 'cancelled', '2025-08-26', '2025-09-25', '2025-08-26 07:59:43', '2025-08-26 08:00:19');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` bigint(20) NOT NULL,
  `client_id` bigint(20) NOT NULL,
  `user_id` bigint(20) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(50) NOT NULL,
  `transaction_id` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'pending',
  `payment_date` datetime DEFAULT NULL,
  `requires_approval` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `client_id`, `user_id`, `amount`, `payment_method`, `transaction_id`, `description`, `status`, `payment_date`, `requires_approval`, `created_at`, `updated_at`) VALUES
(2, 1, 1, 799.00, 'bank_transfer', '6765656789', 'Enterprise Plan - 2,00,000 tokens', 'approved', '2025-08-20 11:10:53', 1, '2025-08-20 05:40:53', '2025-08-20 05:42:29'),
(3, 1, 1, 99.00, 'cheque', '67865865', 'Starter Plan - 10,000 tokens', 'rejected', '2025-08-20 17:26:47', 1, '2025-08-20 11:56:47', '2025-08-20 11:57:18'),
(4, 3, 3, 99.00, 'paypal', '8987889776', 'Starter Plan - 10,000 tokens', 'approved', '2025-08-22 10:02:55', 1, '2025-08-22 04:32:55', '2025-08-22 04:48:18'),
(5, 3, 3, 299.00, 'paypal', '87978978978', 'Professional Plan - 50,000 tokens', 'approved', '2025-08-26 13:09:41', 1, '2025-08-26 07:39:41', '2025-08-26 07:40:35'),
(6, 3, 3, 799.00, 'upi', '21312321312', 'Enterprise Plan - 2,00,000 tokens', 'rejected', '2025-08-26 13:29:43', 1, '2025-08-26 07:59:43', '2025-08-26 08:00:19');

-- --------------------------------------------------------

--
-- Table structure for table `payment_approvals`
--

CREATE TABLE `payment_approvals` (
  `id` bigint(20) NOT NULL,
  `payment_id` bigint(20) NOT NULL,
  `client_id` bigint(20) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(50) DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'pending',
  `requested_date` datetime NOT NULL DEFAULT current_timestamp(),
  `approved_date` datetime DEFAULT NULL,
  `admin_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payment_approvals`
--

INSERT INTO `payment_approvals` (`id`, `payment_id`, `client_id`, `amount`, `payment_method`, `status`, `requested_date`, `approved_date`, `admin_notes`, `created_at`, `updated_at`) VALUES
(2, 2, 1, 799.00, 'bank_transfer', 'approved', '2025-08-20 11:10:53', NULL, NULL, '2025-08-20 05:40:53', '2025-08-20 05:42:29'),
(3, 3, 1, 99.00, 'cheque', 'rejected', '2025-08-20 17:26:47', NULL, NULL, '2025-08-20 11:56:47', '2025-08-20 11:57:18'),
(4, 4, 3, 99.00, 'paypal', 'approved', '2025-08-22 10:02:55', NULL, NULL, '2025-08-22 04:32:55', '2025-08-22 04:48:18'),
(5, 5, 3, 299.00, 'paypal', 'approved', '2025-08-26 13:09:41', NULL, NULL, '2025-08-26 07:39:41', '2025-08-26 07:40:34'),
(6, 6, 3, 799.00, 'upi', 'rejected', '2025-08-26 13:29:43', NULL, NULL, '2025-08-26 07:59:43', '2025-08-26 08:00:19');

-- --------------------------------------------------------

--
-- Table structure for table `reports`
--

CREATE TABLE `reports` (
  `id` int(11) NOT NULL,
  `unique_id` varchar(255) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `company_name` varchar(255) NOT NULL,
  `file_url` text DEFAULT NULL,
  `irc_loss` decimal(15,2) DEFAULT 0.00,
  `irc_coverage` decimal(15,2) DEFAULT 0.00,
  `irc_deductible` decimal(15,2) DEFAULT 0.00,
  `irc_existing_coverage` decimal(15,2) DEFAULT 0.00,
  `irc_coverage_gap` decimal(15,2) DEFAULT 0.00,
  `bil_loss` decimal(15,2) DEFAULT 0.00,
  `bil_coverage` decimal(15,2) DEFAULT 0.00,
  `bil_deductible` decimal(15,2) DEFAULT 0.00,
  `bil_existing_coverage` decimal(15,2) DEFAULT 0.00,
  `bil_coverage_gap` decimal(15,2) DEFAULT 0.00,
  `plc_loss` decimal(15,2) DEFAULT 0.00,
  `plc_coverage` decimal(15,2) DEFAULT 0.00,
  `plc_deductible` decimal(15,2) DEFAULT 0.00,
  `plc_existing_coverage` decimal(15,2) DEFAULT 0.00,
  `plc_coverage_gap` decimal(15,2) DEFAULT 0.00,
  `irc_legal` decimal(15,2) DEFAULT 0.00,
  `irc_forensics` decimal(15,2) DEFAULT 0.00,
  `irc_crisis_management` decimal(15,2) DEFAULT 0.00,
  `irc_technical_response` decimal(15,2) DEFAULT 0.00,
  `irc_notification` decimal(15,2) DEFAULT 0.00,
  `plc_subcat` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`plc_subcat`)),
  `rating` varchar(50) DEFAULT '',
  `industry_rating` varchar(50) DEFAULT '',
  `confidence_level_rating` varchar(50) DEFAULT '',
  `total_loss` decimal(15,2) DEFAULT 0.00,
  `total_loss_with_coverage` decimal(15,2) DEFAULT 0.00,
  `p_value` decimal(10,4) DEFAULT 0.0000,
  `new_estimated_total_loss` varchar(255) DEFAULT NULL,
  `new_overall_likelihood_of_breach` varchar(255) DEFAULT NULL,
  `recommendations` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`recommendations`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `resume_steps`
--

CREATE TABLE `resume_steps` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `unique_id` varchar(255) NOT NULL,
  `business_question_id` int(11) DEFAULT NULL,
  `assessment_id` int(11) DEFAULT NULL,
  `security_id` int(11) DEFAULT NULL,
  `step_completed` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `security_questions`
--

CREATE TABLE `security_questions` (
  `id` int(11) NOT NULL,
  `user_id` varchar(255) NOT NULL,
  `unique_id` varchar(255) NOT NULL,
  `rating` int(11) DEFAULT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `pentest_critical_resolved` varchar(100) DEFAULT NULL,
  `pentest_critical_30_days` varchar(100) DEFAULT NULL,
  `use_mfa` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`use_mfa`)),
  `remote_access` varchar(100) DEFAULT NULL,
  `remote_access_types` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`remote_access_types`)),
  `security_training` varchar(100) DEFAULT NULL,
  `incident_response_training` varchar(100) DEFAULT NULL,
  `computer_safety` varchar(100) DEFAULT NULL,
  `document_procedure` varchar(100) DEFAULT NULL,
  `fix_problems` varchar(100) DEFAULT NULL,
  `updates_in_30_days` varchar(100) DEFAULT NULL,
  `data_encryption` varchar(100) DEFAULT NULL,
  `data_backing` varchar(100) DEFAULT NULL,
  `third_party_controls` varchar(100) DEFAULT NULL,
  `edr_tools_used` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`edr_tools_used`)),
  `handling_alerts` varchar(100) DEFAULT NULL,
  `cybersecurity_professionals` varchar(100) DEFAULT NULL,
  `it_support_staff` varchar(100) DEFAULT NULL,
  `business_continuity_disaster_recovery_teams` varchar(100) DEFAULT NULL,
  `executive_leadership` varchar(100) DEFAULT NULL,
  `special_access` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`special_access`)),
  `special_training` varchar(100) DEFAULT NULL,
  `extra_security` varchar(100) DEFAULT NULL,
  `separate_login` varchar(100) DEFAULT NULL,
  `lock_account` varchar(100) DEFAULT NULL,
  `receive_alert` varchar(100) DEFAULT NULL,
  `external_vendor` varchar(100) DEFAULT NULL,
  `vendor_agreement` varchar(100) DEFAULT NULL,
  `incident_file_url` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `token_usage_logs`
--

CREATE TABLE `token_usage_logs` (
  `id` int(11) NOT NULL,
  `client_id` int(11) NOT NULL,
  `tokens_used` int(11) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `usage_type` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `otp` varchar(10) DEFAULT NULL,
  `otp_expires` datetime DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Stand-in structure for view `user_progress`
-- (See below for the actual view)
--
CREATE TABLE `user_progress` (
`user_id` int(11)
,`unique_id` varchar(255)
,`step_completed` int(11)
,`email` varchar(255)
,`company_name` varchar(100)
,`started_at` timestamp
,`last_updated` timestamp
);

-- --------------------------------------------------------

--
-- Structure for view `assessment_summary`
--
DROP TABLE IF EXISTS `assessment_summary`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `assessment_summary`  AS SELECT `a`.`unique_id` AS `unique_id`, `a`.`user_id` AS `user_id`, `u`.`email` AS `email`, `bq`.`company_name` AS `company_name`, `a`.`assessment_type` AS `assessment_type`, `a`.`assessment_score` AS `assessment_score`, `sq`.`rating` AS `security_rating`, `r`.`total_loss` AS `total_loss`, `r`.`rating` AS `risk_rating`, `a`.`created_at` AS `created_at` FROM ((((`assessments` `a` left join `users` `u` on(`a`.`user_id` = `u`.`id`)) left join `business_questions` `bq` on(`a`.`unique_id` = `bq`.`unique_id`)) left join `security_questions` `sq` on(`a`.`unique_id` = `sq`.`unique_id`)) left join `reports` `r` on(`a`.`unique_id` = `r`.`unique_id`)) ORDER BY `a`.`created_at` DESC ;

-- --------------------------------------------------------

--
-- Structure for view `user_progress`
--
DROP TABLE IF EXISTS `user_progress`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `user_progress`  AS SELECT `rs`.`user_id` AS `user_id`, `rs`.`unique_id` AS `unique_id`, `rs`.`step_completed` AS `step_completed`, `u`.`email` AS `email`, `bq`.`company_name` AS `company_name`, `rs`.`created_at` AS `started_at`, `rs`.`updated_at` AS `last_updated` FROM ((`resume_steps` `rs` left join `users` `u` on(`rs`.`user_id` = `u`.`id`)) left join `business_questions` `bq` on(`rs`.`business_question_id` = `bq`.`id`)) ORDER BY `rs`.`updated_at` DESC ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `assessments`
--
ALTER TABLE `assessments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_unique_id` (`unique_id`),
  ADD KEY `idx_assessments_user_unique` (`user_id`,`unique_id`);

--
-- Indexes for table `business_questions`
--
ALTER TABLE `business_questions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_unique_id` (`unique_id`),
  ADD KEY `idx_business_questions_user_unique` (`user_id`,`unique_id`);

--
-- Indexes for table `clients`
--
ALTER TABLE `clients`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `client_purchases`
--
ALTER TABLE `client_purchases`
  ADD PRIMARY KEY (`id`),
  ADD KEY `client_id` (`client_id`),
  ADD KEY `status` (`status`),
  ADD KEY `purchase_date` (`purchase_date`);

--
-- Indexes for table `client_tokens`
--
ALTER TABLE `client_tokens`
  ADD PRIMARY KEY (`id`),
  ADD KEY `client_id` (`client_id`),
  ADD KEY `status` (`status`);

--
-- Indexes for table `contact_pen_test`
--
ALTER TABLE `contact_pen_test`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_unique_id` (`unique_id`),
  ADD KEY `idx_contact_pen_test_user_unique` (`user_id`,`unique_id`);

--
-- Indexes for table `invoices`
--
ALTER TABLE `invoices`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `invoice_number` (`invoice_number`),
  ADD KEY `payment_id` (`payment_id`),
  ADD KEY `idx_client_id` (`client_id`),
  ADD KEY `idx_status` (`status`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transaction_id` (`transaction_id`),
  ADD KEY `idx_client_id` (`client_id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_status` (`status`);

--
-- Indexes for table `payment_approvals`
--
ALTER TABLE `payment_approvals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payment_id` (`payment_id`),
  ADD KEY `idx_status` (`status`);

--
-- Indexes for table `reports`
--
ALTER TABLE `reports`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_id` (`unique_id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_unique_id` (`unique_id`),
  ADD KEY `idx_reports_user_unique` (`user_id`,`unique_id`);

--
-- Indexes for table `resume_steps`
--
ALTER TABLE `resume_steps`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_unique_id` (`unique_id`),
  ADD KEY `business_question_id` (`business_question_id`),
  ADD KEY `assessment_id` (`assessment_id`),
  ADD KEY `security_id` (`security_id`);

--
-- Indexes for table `security_questions`
--
ALTER TABLE `security_questions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_id` (`user_id`),
  ADD KEY `idx_unique_id` (`unique_id`),
  ADD KEY `idx_security_questions_user_unique` (`user_id`,`unique_id`);

--
-- Indexes for table `token_usage_logs`
--
ALTER TABLE `token_usage_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `client_id` (`client_id`);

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
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `assessments`
--
ALTER TABLE `assessments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `business_questions`
--
ALTER TABLE `business_questions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `clients`
--
ALTER TABLE `clients`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `client_purchases`
--
ALTER TABLE `client_purchases`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `client_tokens`
--
ALTER TABLE `client_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `contact_pen_test`
--
ALTER TABLE `contact_pen_test`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `invoices`
--
ALTER TABLE `invoices`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `payment_approvals`
--
ALTER TABLE `payment_approvals`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `reports`
--
ALTER TABLE `reports`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `resume_steps`
--
ALTER TABLE `resume_steps`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `security_questions`
--
ALTER TABLE `security_questions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `token_usage_logs`
--
ALTER TABLE `token_usage_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `client_purchases`
--
ALTER TABLE `client_purchases`
  ADD CONSTRAINT `client_purchases_ibfk_1` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `client_tokens`
--
ALTER TABLE `client_tokens`
  ADD CONSTRAINT `client_tokens_ibfk_1` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `invoices`
--
ALTER TABLE `invoices`
  ADD CONSTRAINT `invoices_ibfk_1` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `payment_approvals`
--
ALTER TABLE `payment_approvals`
  ADD CONSTRAINT `payment_approvals_ibfk_1` FOREIGN KEY (`payment_id`) REFERENCES `payments` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `resume_steps`
--
ALTER TABLE `resume_steps`
  ADD CONSTRAINT `resume_steps_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `resume_steps_ibfk_2` FOREIGN KEY (`business_question_id`) REFERENCES `business_questions` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `resume_steps_ibfk_3` FOREIGN KEY (`assessment_id`) REFERENCES `assessments` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `resume_steps_ibfk_4` FOREIGN KEY (`security_id`) REFERENCES `security_questions` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `token_usage_logs`
--
ALTER TABLE `token_usage_logs`
  ADD CONSTRAINT `token_usage_logs_ibfk_1` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
