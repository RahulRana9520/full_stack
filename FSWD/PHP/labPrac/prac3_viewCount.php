<?php
session_start(); // Start session

// Check if session variable exists
if(isset($_SESSION["views"])) {
    $_SESSION["views"] = $_SESSION["views"] + 1; // increment
} else {
    $_SESSION["views"] = 1; // first visit
}

// Display count
echo "Page Views: " . $_SESSION["views"];
?>