-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 28, 2026 at 11:23 PM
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
-- Database: `healthcaredb`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointment`
--

CREATE TABLE `appointment` (
  `appID` int(11) NOT NULL,
  `appDateTime` datetime NOT NULL,
  `location` varchar(150) NOT NULL,
  `copay` decimal(7,2) DEFAULT 0.00,
  `patientID` int(11) NOT NULL,
  `providerID` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `appointment`
--

INSERT INTO `appointment` (`appID`, `appDateTime`, `location`, `copay`, `patientID`, `providerID`) VALUES
(1, '2025-11-10 09:00:00', '123 Medical Dr, Dallas TX', 25.00, 1, 1),
(2, '2025-11-15 10:30:00', '456 Clinic Ave, Irving TX', 30.00, 2, 2),
(3, '2025-11-20 14:00:00', '789 Health Blvd, Plano TX', 20.00, 3, 3),
(4, '2025-12-01 08:00:00', '123 Medical Dr, Dallas TX', 25.00, 4, 1),
(5, '2025-12-05 11:00:00', '456 Clinic Ave, Irving TX', 30.00, 1, 2),
(6, '2026-01-08 13:30:00', '789 Health Blvd, Plano TX', 20.00, 2, 3),
(8, '2026-04-28 12:00:00', '123 Medical Dr, Dallas TX', 50.00, 3, 2),
(9, '2026-06-18 05:00:00', '123 Medical Dr, Dallas TX', 50.00, 3, 2),
(11, '2026-04-30 12:30:00', '123 Medical Dr, Dallas TX', 50.00, 4, 1),
(12, '2030-08-16 12:30:00', '123 Medical Dr, Dallas TX', 50.00, 3, 1),
(14, '2026-05-12 09:00:00', '101 Medical Plaza, Suite 100', 25.00, 1, 1),
(15, '2026-05-14 10:30:00', '202 Health Way, Bldg B', 50.00, 2, 2),
(16, '2026-05-20 14:00:00', '303 Wellness Blvd, Clinic North', 15.00, 3, 3),
(17, '2026-06-02 11:15:00', '101 Medical Plaza, Suite 100', 25.00, 4, 1),
(18, '2026-06-15 08:45:00', '202 Health Way, Bldg B', 0.00, 1, 2),
(19, '2026-06-18 13:30:00', '303 Wellness Blvd, Clinic North', 50.00, 2, 3),
(20, '2026-07-08 15:00:00', '101 Medical Plaza, Suite 100', 15.00, 3, 1),
(21, '2026-07-22 09:30:00', '202 Health Way, Bldg B', 35.00, 4, 2),
(22, '2026-08-05 10:00:00', '303 Wellness Blvd, Clinic North', 25.00, 1, 3),
(23, '2026-08-12 14:15:00', '101 Medical Plaza, Suite 100', 35.00, 2, 1),
(24, '2026-08-28 11:00:00', '202 Health Way, Bldg B', 0.00, 3, 2),
(25, '2026-09-03 08:30:00', '303 Wellness Blvd, Clinic North', 50.00, 4, 3),
(26, '2026-09-15 16:00:00', '101 Medical Plaza, Suite 100', 25.00, 1, 1),
(27, '2026-09-24 13:45:00', '202 Health Way, Bldg B', 15.00, 2, 2),
(28, '2026-10-06 09:15:00', '303 Wellness Blvd, Clinic North', 35.00, 3, 3),
(29, '2026-10-14 10:45:00', '101 Medical Plaza, Suite 100', 0.00, 4, 1),
(30, '2026-10-29 15:30:00', '202 Health Way, Bldg B', 50.00, 1, 2),
(31, '2026-11-04 11:30:00', '303 Wellness Blvd, Clinic North', 25.00, 2, 3),
(32, '2026-11-18 14:45:00', '101 Medical Plaza, Suite 100', 35.00, 3, 1),
(33, '2026-12-02 09:45:00', '202 Health Way, Bldg B', 15.00, 4, 2);

-- --------------------------------------------------------

--
-- Table structure for table `contractedwith`
--

CREATE TABLE `contractedwith` (
  `providerID` int(11) NOT NULL,
  `insuranceID` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contractedwith`
--

INSERT INTO `contractedwith` (`providerID`, `insuranceID`) VALUES
(1, 1),
(1, 2),
(2, 1),
(2, 3),
(3, 2),
(3, 4);

-- --------------------------------------------------------

--
-- Table structure for table `emergencycontact`
--

CREATE TABLE `emergencycontact` (
  `contactID` int(11) NOT NULL,
  `patientID` int(11) NOT NULL,
  `relationship` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `emergencycontact`
--

INSERT INTO `emergencycontact` (`contactID`, `patientID`, `relationship`) VALUES
(8, 1, 'Spouse'),
(8, 4, 'Spouse'),
(9, 2, 'Parent'),
(10, 3, 'Sibling'),
(23, 3, 'Wife'),
(24, 4, 'wife');

-- --------------------------------------------------------

--
-- Table structure for table `insurance`
--

CREATE TABLE `insurance` (
  `insuranceID` int(11) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `insurance`
--

INSERT INTO `insurance` (`insuranceID`, `name`) VALUES
(1, 'BlueCross BlueShield'),
(2, 'Aetna Health'),
(3, 'United Healthcare'),
(4, 'Cigna');

-- --------------------------------------------------------

--
-- Table structure for table `insured`
--

CREATE TABLE `insured` (
  `patientID` int(11) NOT NULL,
  `insuranceID` int(11) NOT NULL,
  `policyNumber` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `insured`
--

INSERT INTO `insured` (`patientID`, `insuranceID`, `policyNumber`) VALUES
(1, 1, 'BCBS-001-2024'),
(1, 3, 'UHC-101-2024'),
(2, 2, 'AETNA-202-2024'),
(3, 3, 'UHC-303-2024'),
(4, 1, 'BCBS-004-2024');

-- --------------------------------------------------------

--
-- Table structure for table `medication`
--

CREATE TABLE `medication` (
  `medID` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `brand` varchar(100) DEFAULT NULL,
  `dosage` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `medication`
--

INSERT INTO `medication` (`medID`, `name`, `brand`, `dosage`) VALUES
(1, 'Aspirin', 'Bayer', '81 mg'),
(2, 'Lisinopril', 'Zestril', '10 mg'),
(3, 'Metformin', 'Glucophage', '500 mg'),
(4, 'Atorvastatin', 'Lipitor', '20 mg'),
(5, 'Ibuprofen', 'Advil', '400 mg');

-- --------------------------------------------------------

--
-- Table structure for table `message`
--

CREATE TABLE `message` (
  `messageID` int(11) NOT NULL,
  `senderID` int(11) NOT NULL,
  `recieverID` int(11) NOT NULL,
  `sentTime` datetime DEFAULT current_timestamp(),
  `messageText` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `message`
--

INSERT INTO `message` (`messageID`, `senderID`, `recieverID`, `sentTime`, `messageText`) VALUES
(1, 3, 7, '2026-04-26 22:48:39', 'test message'),
(2, 5, 1, '2026-04-26 23:02:03', 'Your blood test results from Tuesday are now available in the patient portal. Everything looks normal.'),
(3, 6, 2, '2026-04-26 23:02:03', 'Reminder: You have an upcoming appointment with Dr. Smith on Monday at 9:00 AM.'),
(4, 7, 3, '2026-04-26 23:02:03', 'Your prescription for Amoxicillin has been successfully routed to your primary pharmacy.'),
(5, 5, 4, '2026-04-26 23:02:03', 'Please call the clinic at your earliest convenience to schedule a follow-up appointment to discuss your recent MRI scan.'),
(6, 6, 1, '2026-04-26 23:02:03', 'We have received the referral from your physical therapist. Please reach out to schedule your consultation.'),
(7, 7, 2, '2026-04-26 23:02:03', 'Friendly reminder: Your annual flu shot is due. Walk-ins are welcome Monday through Friday, 8 AM to 4 PM.'),
(8, 5, 3, '2026-04-26 23:02:03', 'Just a quick reminder to fast for 12 hours before your lipid panel tomorrow morning. You may drink water.'),
(9, 6, 4, '2026-04-26 23:02:03', 'Your recent lab work shows your cholesterol levels are slightly elevated. Let us discuss dietary changes at your next visit.'),
(10, 7, 1, '2026-04-26 23:02:03', 'Please note that the clinic will be closed this Friday for the holiday. If you experience a medical emergency, dial 911.'),
(11, 5, 2, '2026-04-26 23:02:03', 'Good news, your biopsy results came back negative. No further action is required at this time.'),
(12, 6, 3, '2026-04-26 23:02:03', 'Please log in to the secure patient portal to review and sign your updated consent forms prior to your telehealth visit.'),
(13, 7, 4, '2026-04-26 23:02:03', 'We had a cancellation today. Would you like to move your 3:00 PM appointment up to 1:00 PM? Please reply to confirm.'),
(14, 5, 1, '2026-04-26 23:02:03', 'Your Vitamin D levels are a bit low. I have prescribed a supplement, which should be ready for pickup this afternoon.'),
(15, 6, 2, '2026-04-26 23:02:03', 'Reminder: Your telehealth appointment starts in 15 minutes. Please click the link in your email to join the waiting room.'),
(16, 7, 3, '2026-04-26 23:02:03', 'Your X-ray shows no signs of a fracture. Continue to rest, ice the area, and take over-the-counter anti-inflammatories as needed.'),
(17, 4, 6, '2026-04-27 21:14:17', 'test\n'),
(18, 7, 3, '2026-04-28 12:42:00', 'test test test ');

-- --------------------------------------------------------

--
-- Table structure for table `patient`
--

CREATE TABLE `patient` (
  `patientID` int(11) NOT NULL,
  `personID` int(11) NOT NULL,
  `email` char(100) NOT NULL,
  `pass` char(100) NOT NULL,
  `SSN` char(11) NOT NULL,
  `DOB` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `patient`
--

INSERT INTO `patient` (`patientID`, `personID`, `email`, `pass`, `SSN`, `DOB`) VALUES
(1, 1, 'jamescarter@gmail.com', '1234', '123-45-6789', '1985-03-12'),
(2, 2, 'mariagonzalez@gmail.com', '1234', '234-56-7890', '1992-07-25'),
(3, 3, 'davidkim@gmail.com', '1234', '123-45-6799', '2005-06-08'),
(4, 4, 'aishapatel@gmail.com', '1234', '456-78-9012', '2001-01-17');

-- --------------------------------------------------------

--
-- Table structure for table `person`
--

CREATE TABLE `person` (
  `personID` int(11) NOT NULL,
  `FName` varchar(50) NOT NULL,
  `MI` char(1) DEFAULT NULL,
  `LName` varchar(50) NOT NULL,
  `phoneNumber` varchar(15) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `person`
--

INSERT INTO `person` (`personID`, `FName`, `MI`, `LName`, `phoneNumber`) VALUES
(1, 'James', 'A', 'Carter', '214-555-0101'),
(2, 'Maria', 'L', 'Gonzalez', '972-555-0202'),
(3, 'David', 'A', 'Kim', '123-456-7890'),
(4, 'Aisha', 'N', 'Patel', '817-555-0404'),
(5, 'Robert', 'T', 'Nguyen', '214-555-0505'),
(6, 'Sarah', 'M', 'Thompson', '972-555-0606'),
(7, 'Carlos', 'M', 'Rivera', '7897897890'),
(8, 'Linda', 'J', 'Carter', '214-555-0808'),
(9, 'Patrick', 'S', 'Nguyen', '972-555-0909'),
(10, 'Priya', 'K', 'Patel', '469-555-1010'),
(23, 'Sandra', NULL, 'Kim', '123-654-9871'),
(24, 'person', NULL, 'person', '1234');

-- --------------------------------------------------------

--
-- Table structure for table `postvisitsummary`
--

CREATE TABLE `postvisitsummary` (
  `appID` int(11) NOT NULL,
  `creationDateTime` datetime NOT NULL,
  `visitSummary` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `postvisitsummary`
--

INSERT INTO `postvisitsummary` (`appID`, `creationDateTime`, `visitSummary`) VALUES
(1, '2025-11-10 10:00:00', 'Patient reported mild chest discomfort. EKG normal. Prescribed aspirin and follow-up recommended.'),
(2, '2025-11-15 11:30:00', 'Routine annual checkup. Blood pressure slightly elevated. Diet and exercise counseling provided.'),
(3, '2025-11-20 15:00:00', 'Patient complained of knee pain. X-ray ordered. Physical therapy recommended.'),
(4, '2025-12-01 09:00:00', 'Follow-up for shortness of breath. Stress test scheduled for next visit.'),
(5, '2025-12-05 12:00:00', 'Patient recovering well. Medication dosage adjusted as discussed.');

-- --------------------------------------------------------

--
-- Table structure for table `prescription`
--

CREATE TABLE `prescription` (
  `patientID` int(11) NOT NULL,
  `providerID` int(11) NOT NULL,
  `medID` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prescription`
--

INSERT INTO `prescription` (`patientID`, `providerID`, `medID`) VALUES
(1, 1, 1),
(1, 1, 4),
(2, 2, 2),
(2, 2, 3),
(3, 3, 5),
(4, 1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `prescriptionrefill`
--

CREATE TABLE `prescriptionrefill` (
  `patientID` int(11) NOT NULL,
  `providerID` int(11) NOT NULL,
  `medID` int(11) NOT NULL,
  `refillID` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `refillDate` date NOT NULL,
  `pharmacyAddress` varchar(200) DEFAULT NULL,
  `approved` smallint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prescriptionrefill`
--

INSERT INTO `prescriptionrefill` (`patientID`, `providerID`, `medID`, `refillID`, `quantity`, `refillDate`, `pharmacyAddress`, `approved`) VALUES
(1, 1, 1, 1, 30, '2025-12-01', '100 CVS Way, Dallas TX 75201', 1),
(1, 1, 1, 7, 30, '2026-01-01', '100 CVS Way, Dallas TX 75201', 1),
(1, 1, 4, 2, 30, '2025-12-10', '200 Walgreens Blvd, Dallas TX 75202', 1),
(2, 2, 2, 3, 60, '2025-12-05', '300 Rite Aid Rd, Irving TX 75038', 1),
(2, 2, 3, 4, 60, '2025-12-05', '300 Rite Aid Rd, Irving TX 75038', 1),
(3, 3, 5, 5, 20, '2025-12-15', '400 HEB Pharmacy, Plano TX 75023', 1),
(3, 3, 5, 9, 30, '2026-04-26', '100 CVS Way, Dallas TX 75201', 2),
(3, 3, 5, 12, 30, '2026-04-27', '100 CVS Way, Dallas TX 75201', 2),
(3, 3, 5, 13, 30, '2026-04-27', '100 CVS Way, Dallas TX 75201', 2),
(3, 3, 5, 18, 30, '2026-04-27', '100 CVS Way, Dallas TX 75201', 2),
(4, 1, 1, 6, 30, '2026-01-05', '100 CVS Way, Dallas TX 75201', 1),
(4, 1, 1, 17, 30, '2026-04-27', '100 CVS Way, Dallas TX 75201', 0);

-- --------------------------------------------------------

--
-- Table structure for table `provider`
--

CREATE TABLE `provider` (
  `providerID` int(11) NOT NULL,
  `personID` int(11) NOT NULL,
  `email` char(100) NOT NULL,
  `pass` char(100) NOT NULL,
  `speciality` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `provider`
--

INSERT INTO `provider` (`providerID`, `personID`, `email`, `pass`, `speciality`) VALUES
(1, 5, 'robertnguyen@gmail.com', '1234', 'Cardiology'),
(2, 6, 'sarahthompson@gmail.com', '1234', 'General Practice'),
(3, 7, 'carlosrivera@gmail.com', '1234', 'Primary Care');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointment`
--
ALTER TABLE `appointment`
  ADD PRIMARY KEY (`appID`),
  ADD UNIQUE KEY `uq_app_slot` (`patientID`,`providerID`,`appDateTime`),
  ADD KEY `fk_app_provider` (`providerID`);

--
-- Indexes for table `contractedwith`
--
ALTER TABLE `contractedwith`
  ADD PRIMARY KEY (`providerID`,`insuranceID`),
  ADD KEY `fk_cw_insurance` (`insuranceID`);

--
-- Indexes for table `emergencycontact`
--
ALTER TABLE `emergencycontact`
  ADD PRIMARY KEY (`contactID`,`patientID`),
  ADD KEY `fk_ec_patient` (`patientID`);

--
-- Indexes for table `insurance`
--
ALTER TABLE `insurance`
  ADD PRIMARY KEY (`insuranceID`);

--
-- Indexes for table `insured`
--
ALTER TABLE `insured`
  ADD PRIMARY KEY (`patientID`,`insuranceID`),
  ADD KEY `fk_insured_insurance` (`insuranceID`);

--
-- Indexes for table `medication`
--
ALTER TABLE `medication`
  ADD PRIMARY KEY (`medID`);

--
-- Indexes for table `message`
--
ALTER TABLE `message`
  ADD PRIMARY KEY (`messageID`);

--
-- Indexes for table `patient`
--
ALTER TABLE `patient`
  ADD PRIMARY KEY (`patientID`),
  ADD UNIQUE KEY `uq_patient_ssn` (`SSN`),
  ADD UNIQUE KEY `uq_patient_person` (`personID`);

--
-- Indexes for table `person`
--
ALTER TABLE `person`
  ADD PRIMARY KEY (`personID`);

--
-- Indexes for table `postvisitsummary`
--
ALTER TABLE `postvisitsummary`
  ADD PRIMARY KEY (`appID`,`creationDateTime`);

--
-- Indexes for table `prescription`
--
ALTER TABLE `prescription`
  ADD PRIMARY KEY (`patientID`,`providerID`,`medID`),
  ADD KEY `fk_rx_provider` (`providerID`),
  ADD KEY `fk_rx_med` (`medID`);

--
-- Indexes for table `prescriptionrefill`
--
ALTER TABLE `prescriptionrefill`
  ADD PRIMARY KEY (`patientID`,`providerID`,`medID`,`refillID`),
  ADD UNIQUE KEY `refillID` (`refillID`);

--
-- Indexes for table `provider`
--
ALTER TABLE `provider`
  ADD PRIMARY KEY (`providerID`),
  ADD UNIQUE KEY `uq_provider_person` (`personID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `appointment`
--
ALTER TABLE `appointment`
  MODIFY `appID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT for table `insurance`
--
ALTER TABLE `insurance`
  MODIFY `insuranceID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `medication`
--
ALTER TABLE `medication`
  MODIFY `medID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `message`
--
ALTER TABLE `message`
  MODIFY `messageID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `patient`
--
ALTER TABLE `patient`
  MODIFY `patientID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `person`
--
ALTER TABLE `person`
  MODIFY `personID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `prescriptionrefill`
--
ALTER TABLE `prescriptionrefill`
  MODIFY `refillID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `provider`
--
ALTER TABLE `provider`
  MODIFY `providerID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointment`
--
ALTER TABLE `appointment`
  ADD CONSTRAINT `fk_app_patient` FOREIGN KEY (`patientID`) REFERENCES `patient` (`patientID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_app_provider` FOREIGN KEY (`providerID`) REFERENCES `provider` (`providerID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `contractedwith`
--
ALTER TABLE `contractedwith`
  ADD CONSTRAINT `fk_cw_insurance` FOREIGN KEY (`insuranceID`) REFERENCES `insurance` (`insuranceID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_cw_provider` FOREIGN KEY (`providerID`) REFERENCES `provider` (`providerID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `emergencycontact`
--
ALTER TABLE `emergencycontact`
  ADD CONSTRAINT `fk_ec_contact` FOREIGN KEY (`contactID`) REFERENCES `person` (`personID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_ec_patient` FOREIGN KEY (`patientID`) REFERENCES `patient` (`patientID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `insured`
--
ALTER TABLE `insured`
  ADD CONSTRAINT `fk_insured_insurance` FOREIGN KEY (`insuranceID`) REFERENCES `insurance` (`insuranceID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_insured_patient` FOREIGN KEY (`patientID`) REFERENCES `patient` (`patientID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `patient`
--
ALTER TABLE `patient`
  ADD CONSTRAINT `fk_patient_person` FOREIGN KEY (`personID`) REFERENCES `person` (`personID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `postvisitsummary`
--
ALTER TABLE `postvisitsummary`
  ADD CONSTRAINT `fk_pvs_app` FOREIGN KEY (`appID`) REFERENCES `appointment` (`appID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `prescription`
--
ALTER TABLE `prescription`
  ADD CONSTRAINT `fk_rx_med` FOREIGN KEY (`medID`) REFERENCES `medication` (`medID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_rx_patient` FOREIGN KEY (`patientID`) REFERENCES `patient` (`patientID`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_rx_provider` FOREIGN KEY (`providerID`) REFERENCES `provider` (`providerID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `prescriptionrefill`
--
ALTER TABLE `prescriptionrefill`
  ADD CONSTRAINT `fk_refill_rx` FOREIGN KEY (`patientID`,`providerID`,`medID`) REFERENCES `prescription` (`patientID`, `providerID`, `medID`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `provider`
--
ALTER TABLE `provider`
  ADD CONSTRAINT `fk_provider_person` FOREIGN KEY (`personID`) REFERENCES `person` (`personID`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
