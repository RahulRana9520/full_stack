CREATE DATABASE company;

USE company;

CREATE TABLE PERS (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    dno INT
);

INSERT INTO PERS (name, dno) VALUES
('Rahul', 10),
('Amit', 20),
('Neha', 10),
('Priya', 30);