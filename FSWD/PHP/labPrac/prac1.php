<?php
session_start(); // Start the session

// Store data in session
$_SESSION["username"] = "Rahul";

echo "Session started.<br>";
echo "Username stored in session.<br>";
?>

<a href="prac1_welcome.php">Go to Welcome Page</a>