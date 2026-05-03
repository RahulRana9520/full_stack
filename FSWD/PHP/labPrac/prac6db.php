<?php
$conn = mysqli_connect("localhost", "root", "", "test_admin");

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>