<?php
session_start(); // Resume session

if(isset($_SESSION["username"])) {
    echo "Welcome, " . $_SESSION["username"] . "<br>";
    echo '<a href="prac1_logout.php">Logout</a>';
} else {
    echo "Session not found.";
}
?>