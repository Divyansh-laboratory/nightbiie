# MySQL Lab Assignments — Complete Observation Notebook

Executed on MySQL Community Server 8.4.9 (`root@localhost`). All tables populated with a minimum of 5 records per table as requested.

---

## Lab 1: DML Commands (`Lab 1.pdf`)

### Question 1: Database `college` — Table `Student`
**Operations:**
1. Create database `college`
2. Create table `Student (RollNo INT PRIMARY KEY, Name VARCHAR(50), Age INT, Course VARCHAR(50), Marks INT)`
3. Display structure (`DESC Student`)
4. Insert 5 student records
5. Display all records (`SELECT * FROM Student`)
6. Update marks using RollNo
7. Update age and marks in a single statement
8. Delete a record using RollNo
9. Display final contents

**Queries & Outputs:**
```sql
-- 1. Create database
CREATE DATABASE college;

-- 2. Create table
CREATE TABLE Student (
  RollNo INT PRIMARY KEY,
  Name VARCHAR(50),
  Age INT,
  Course VARCHAR(50),
  Marks INT
);

-- 3. Structure
DESC Student;
-- Output:
+--------+-------------+------+-----+---------+-------+
| Field  | Type        | Null | Key | Default | Extra |
+--------+-------------+------+-----+---------+-------+
| RollNo | int         | NO   | PRI | NULL    |       |
| Name   | varchar(50) | YES  |     | NULL    |       |
| Age    | int         | YES  |     | NULL    |       |
| Course | varchar(50) | YES  |     | NULL    |       |
| Marks  | int         | YES  |     | NULL    |       |
+--------+-------------+------+-----+---------+-------+

-- 4. Insert 5 records
INSERT INTO Student VALUES
 (101, 'Aarav', 19, 'BCA', 85),
 (102, 'Diya', 20, 'BSc CS', 92),
 (103, 'Rohan', 18, 'BCA', 78),
 (104, 'Sneha', 21, 'MCA', 88),
 (105, 'Karan', 19, 'BCA', 95);

-- 5. Select all
SELECT * FROM Student;
-- Output:
+--------+-------+------+--------+-------+
| RollNo | Name  | Age  | Course | Marks |
+--------+-------+------+--------+-------+
|    101 | Aarav |   19 | BCA    |    85 |
|    102 | Diya  |   20 | BSc CS |    92 |
|    103 | Rohan |   18 | BCA    |    78 |
|    104 | Sneha |   21 | MCA    |    88 |
|    105 | Karan |   19 | BCA    |    95 |
+--------+-------+------+--------+-------+

-- 6. Update marks for RollNo 103
UPDATE Student SET Marks = 90 WHERE RollNo = 103;

-- 7. Update age and marks in single statement for RollNo 104
UPDATE Student SET Age = 22, Marks = 81 WHERE RollNo = 104;

-- 8. Delete record for RollNo 105
DELETE FROM Student WHERE RollNo = 105;

-- 9. Final contents
SELECT * FROM Student;
-- Output:
+--------+-------+------+--------+-------+
| RollNo | Name  | Age  | Course | Marks |
+--------+-------+------+--------+-------+
|    101 | Aarav |   19 | BCA    |    85 |
|    102 | Diya  |   20 | BSc CS |    92 |
|    103 | Rohan |   18 | BCA    |    90 |
|    104 | Sneha |   22 | MCA    |    81 |
+--------+-------+------+--------+-------+
```

---

### Question 2: Database `Company` — Table `Employee`
**Operations:**
1. Create database `Company`
2. Create table `Employee (EmpID INT PRIMARY KEY, Name VARCHAR(50), Department VARCHAR(50), Age INT, Salary DECIMAL(10,2))`
3. Display structure (`DESC Employee`)
4. Insert 5 employee records
5. Display all records (`SELECT * FROM Employee`)
6. Update salary using EmpID
7. Update department and salary in a single statement
8. Delete a record using EmpID
9. Display final contents

**Queries & Outputs:**
```sql
-- 1. Create database
CREATE DATABASE Company;

-- 2. Create table
CREATE TABLE Employee (
  EmpID INT PRIMARY KEY,
  Name VARCHAR(50),
  Department VARCHAR(50),
  Age INT,
  Salary DECIMAL(10,2)
);

-- 3. Structure
DESC Employee;
-- Output:
+------------+---------------+------+-----+---------+-------+
| Field      | Type          | Null | Key | Default | Extra |
+------------+---------------+------+-----+---------+-------+
| EmpID      | int           | NO   | PRI | NULL    |       |
| Name       | varchar(50)   | YES  |     | NULL    |       |
| Department | varchar(50)   | YES  |     | NULL    |       |
| Age        | int           | YES  |     | NULL    |       |
| Salary     | decimal(10,2) | YES  |     | NULL    |       |
+------------+---------------+------+-----+---------+-------+

-- 4. Insert 5 records
INSERT INTO Employee VALUES
 (501, 'Priya', 'HR', 26, 45000.00),
 (502, 'Vikram', 'IT', 31, 78000.00),
 (503, 'Neha', 'Finance', 29, 62000.00),
 (504, 'Arjun', 'IT', 24, 69000.00),
 (505, 'Ritu', 'Marketing', 27, 54000.00);

-- 5. Select all
SELECT * FROM Employee;
-- Output:
+-------+--------+------------+------+----------+
| EmpID | Name   | Department | Age  | Salary   |
+-------+--------+------------+------+----------+
|   501 | Priya  | HR         |   26 | 45000.00 |
|   502 | Vikram | IT         |   31 | 78000.00 |
|   503 | Neha   | Finance    |   29 | 62000.00 |
|   504 | Arjun  | IT         |   24 | 69000.00 |
|   505 | Ritu   | Marketing  |   27 | 54000.00 |
+-------+--------+------------+------+----------+

-- 6. Update salary for EmpID 502
UPDATE Employee SET Salary = 85000.00 WHERE EmpID = 502;

-- 7. Update department and salary in single statement for EmpID 503
UPDATE Employee SET Department = 'IT', Salary = 61000.00 WHERE EmpID = 503;

-- 8. Delete record for EmpID 505
DELETE FROM Employee WHERE EmpID = 505;

-- 9. Final contents
SELECT * FROM Employee;
-- Output:
+-------+--------+------------+------+----------+
| EmpID | Name   | Department | Age  | Salary   |
+-------+--------+------------+------+----------+
|   501 | Priya  | HR         |   26 | 45000.00 |
|   502 | Vikram | IT         |   31 | 85000.00 |
|   503 | Neha   | IT         |   29 | 61000.00 |
|   504 | Arjun  | IT         |   24 | 69000.00 |
+-------+--------+------------+------+----------+
```

---

## Lab 2: DDL Commands (`Lab 2.pdf`)

### Question 1: Database `Hospital` — Tables `Patient` & `Doctor`
**Operations:**
1. Create database `Hospital`
2. Create table `Patient (PatientID INT PRIMARY KEY, Name VARCHAR(50), Age INT, Gender VARCHAR(10), Disease VARCHAR(50))` + insert 5 records
3. Create table `Doctor (DoctorID INT PRIMARY KEY, Name VARCHAR(50), Specialization VARCHAR(50), Salary DECIMAL(10,2))` + insert 5 records
4. Display structure of both tables (`DESC Patient`, `DESC Doctor`)
5. Add column `PhoneNo` to `Patient`
6. Modify `Name` to `VARCHAR(100)`
7. Rename `Disease` to `Diagnosis`
8. Remove `Gender` column from `Patient`
9. Rename `Patient` to `PatientDetails`
10. Drop `Doctor` table
11. Display remaining tables and structures
12. Drop `Hospital` database

**Queries & Outputs:**
```sql
-- 1. Create database
CREATE DATABASE Hospital;

-- 2. Patient table + 5 records
CREATE TABLE Patient (
  PatientID INT PRIMARY KEY,
  Name VARCHAR(50),
  Age INT,
  Gender VARCHAR(10),
  Disease VARCHAR(50)
);
INSERT INTO Patient VALUES
 (1, 'Aman', 19, 'Male', 'Flu'),
 (2, 'Bhumi', 24, 'Female', 'Migraine'),
 (3, 'Rahul', 35, 'Male', 'Diabetes'),
 (4, 'Simran', 42, 'Female', 'Thyroid'),
 (5, 'Arif', 28, 'Male', 'Fever');

-- 3. Doctor table + 5 records
CREATE TABLE Doctor (
  DoctorID INT PRIMARY KEY,
  Name VARCHAR(50),
  Specialization VARCHAR(50),
  Salary DECIMAL(10,2)
);
INSERT INTO Doctor VALUES
 (101, 'Dr. Sharma', 'Cardiology', 95000.00),
 (102, 'Dr. Iyer', 'Neurology', 88000.00),
 (103, 'Dr. Khan', 'Pediatrics', 72000.00),
 (104, 'Dr. Bose', 'Orthopedics', 81000.00),
 (105, 'Dr. Mehta', 'Dermatology', 68000.00);

-- 4. Display structures
DESC Patient;
DESC Doctor;
-- Output (Patient):
+-----------+-------------+------+-----+---------+-------+
| Field     | Type        | Null | Key | Default | Extra |
+-----------+-------------+------+-----+---------+-------+
| PatientID | int         | NO   | PRI | NULL    |       |
| Name      | varchar(50) | YES  |     | NULL    |       |
| Age       | int         | YES  |     | NULL    |       |
| Gender    | varchar(10) | YES  |     | NULL    |       |
| Disease   | varchar(50) | YES  |     | NULL    |       |
+-----------+-------------+------+-----+---------+-------+
-- Output (Doctor):
+----------------+---------------+------+-----+---------+-------+
| Field          | Type          | Null | Key | Default | Extra |
+----------------+---------------+------+-----+---------+-------+
| DoctorID       | int           | NO   | PRI | NULL    |       |
| Name           | varchar(50)   | YES  |     | NULL    |       |
| Specialization | varchar(50)   | YES  |     | NULL    |       |
| Salary         | decimal(10,2) | YES  |     | NULL    |       |
+----------------+---------------+------+-----+---------+-------+

-- 5. Add PhoneNo
ALTER TABLE Patient ADD PhoneNo VARCHAR(15);

-- 6. Modify Name to VARCHAR(100)
ALTER TABLE Patient MODIFY Name VARCHAR(100);

-- 7. Rename Disease to Diagnosis
ALTER TABLE Patient CHANGE Disease Diagnosis VARCHAR(50);

-- 8. Drop Gender column
ALTER TABLE Patient DROP COLUMN Gender;

-- 9. Rename Patient to PatientDetails
RENAME TABLE Patient TO PatientDetails;

-- 10. Drop Doctor table
DROP TABLE Doctor;

-- 11. Show remaining tables + structure
SHOW TABLES;
DESC PatientDetails;
-- Output (SHOW TABLES):
+--------------------+
| Tables_in_hospital |
+--------------------+
| patientdetails     |
+--------------------+
-- Output (DESC PatientDetails):
+-----------+--------------+------+-----+---------+-------+
| Field     | Type         | Null | Key | Default | Extra |
+-----------+--------------+------+-----+---------+-------+
| PatientID | int          | NO   | PRI | NULL    |       |
| Name      | varchar(100) | YES  |     | NULL    |       |
| Age       | int          | YES  |     | NULL    |       |
| Diagnosis | varchar(50)  | YES  |     | NULL    |       |
| PhoneNo   | varchar(15)  | YES  |     | NULL    |       |
+-----------+--------------+------+-----+---------+-------+

-- 12. Drop Hospital database
DROP DATABASE Hospital;
```

---

### Question 2: Database `OnlineShopping` — Tables `Product` & `Customer`
**Operations:**
1. Create database `OnlineShopping`
2. Create table `Product (ProductID INT PRIMARY KEY, ProductName VARCHAR(100), Category VARCHAR(50), Price DECIMAL(8,2), Quantity INT)` + 5 records
3. Create table `Customer (CustomerID INT PRIMARY KEY, Name VARCHAR(100), Email VARCHAR(100), City VARCHAR(50))` + 5 records
4. Display structure of both tables (`DESC Product`, `DESC Customer`)
5. Add `Discount` column to `Product`
6. Modify `Price` to `DECIMAL(10,2)`
7. Rename `Quantity` to `Stock`
8. Add `PhoneNo` column to `Customer`
9. Drop `City` column from `Customer`
10. Rename `Product` to `ProductDetails`
11. Drop `Customer` table
12. Display remaining tables and structures
13. Drop `OnlineShopping` database

**Queries & Outputs:**
```sql
-- 1. Create database
CREATE DATABASE OnlineShopping;

-- 2. Product table + 5 records
CREATE TABLE Product (
  ProductID INT PRIMARY KEY,
  ProductName VARCHAR(100),
  Category VARCHAR(50),
  Price DECIMAL(8,2),
  Quantity INT
);
INSERT INTO Product VALUES
 (1, 'Wireless Headphones', 'Electronics', 2499.00, 40),
 (2, 'Cotton T-Shirt', 'Apparel', 599.00, 120),
 (3, 'Steel Water Bottle', 'Lifestyle', 850.00, 65),
 (4, 'Running Shoes', 'Footwear', 3299.00, 25),
 (5, 'LED Desk Lamp', 'Electronics', 1499.00, 80);

-- 3. Customer table + 5 records
CREATE TABLE Customer (
  CustomerID INT PRIMARY KEY,
  Name VARCHAR(100),
  Email VARCHAR(100),
  City VARCHAR(50)
);
INSERT INTO Customer VALUES
 (1001, 'Aditi Rao', 'aditi.rao@mail.com', 'Mumbai'),
 (1002, 'Karan Singh', 'karan.s@mail.com', 'Delhi'),
 (1003, 'Meera Nair', 'meera.n@mail.com', 'Kochi'),
 (1004, 'Dev Patel', 'dev.p@mail.com', 'Ahmedabad'),
 (1005, 'Zoya Ali', 'zoya.a@mail.com', 'Hyderabad');

-- 4. Structure
DESC Product;
DESC Customer;
-- Output (Product):
+-------------+--------------+------+-----+---------+-------+
| Field       | Type         | Null | Key | Default | Extra |
+-------------+--------------+------+-----+---------+-------+
| ProductID   | int          | NO   | PRI | NULL    |       |
| ProductName | varchar(100) | YES  |     | NULL    |       |
| Category    | varchar(50)  | YES  |     | NULL    |       |
| Price       | decimal(8,2) | YES  |     | NULL    |       |
| Quantity    | int          | YES  |     | NULL    |       |
+-------------+--------------+------+-----+---------+-------+
-- Output (Customer):
+------------+--------------+------+-----+---------+-------+
| Field      | Type         | Null | Key | Default | Extra |
+------------+--------------+------+-----+---------+-------+
| CustomerID | int          | NO   | PRI | NULL    |       |
| Name       | varchar(100) | YES  |     | NULL    |       |
| Email      | varchar(100) | YES  |     | NULL    |       |
| City       | varchar(50)  | YES  |     | NULL    |       |
+------------+--------------+------+-----+---------+-------+

-- 5. Add Discount column to Product
ALTER TABLE Product ADD Discount DECIMAL(5,2);

-- 6. Modify Price to DECIMAL(10,2)
ALTER TABLE Product MODIFY Price DECIMAL(10,2);

-- 7. Rename Quantity to Stock
ALTER TABLE Product RENAME COLUMN Quantity TO Stock;

-- 8. Add PhoneNo to Customer
ALTER TABLE Customer ADD PhoneNo VARCHAR(15);

-- 9. Drop City column from Customer
ALTER TABLE Customer DROP COLUMN City;

-- 10. Rename Product to ProductDetails
RENAME TABLE Product TO ProductDetails;

-- 11. Drop Customer table
DROP TABLE Customer;

-- 12. Show remaining tables + structure
SHOW TABLES;
DESC ProductDetails;
-- Output (SHOW TABLES):
+--------------------------+
| Tables_in_onlineshopping |
+--------------------------+
| productdetails           |
+--------------------------+
-- Output (DESC ProductDetails):
+-------------+---------------+------+-----+---------+-------+
| Field       | Type          | Null | Key | Default | Extra |
+-------------+---------------+------+-----+---------+-------+
| ProductID   | int           | NO   | PRI | NULL    |       |
| ProductName | varchar(100)  | YES  |     | NULL    |       |
| Category    | varchar(50)   | YES  |     | NULL    |       |
| Price       | decimal(10,2) | YES  |     | NULL    |       |
| Stock       | int           | YES  |     | NULL    |       |
| Discount    | decimal(5,2)  | YES  |     | NULL    |       |
+-------------+---------------+------+-----+---------+-------+

-- 13. Drop OnlineShopping database
DROP DATABASE OnlineShopping;
```
