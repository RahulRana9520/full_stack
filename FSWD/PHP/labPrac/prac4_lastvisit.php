<?php
// Check if cookie exists
if(isset($_COOKIE["last_visit"])) {
    echo "Last visited on: " . $_COOKIE["last_visit"] . "<br>";
} else {
    echo "This is your first visit.<br>";
}

// Store current date-time in cookie
date_default_timezone_set("Asia/Kolkata");
$current_time = date("d-m-Y H:i:s");

// Set cookie (expires in 1 day)
setcookie("last_visit", $current_time, time() + 86400);
?>