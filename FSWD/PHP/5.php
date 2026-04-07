<?php
session_start();
$_SESSION["name"] = "Ayush";
$_SESSION["id"] = "2006";

if (isset($_SESSION["count"])) {
    $_SESSION["count"]++;
} else {
    $_SESSION["count"] = 1;
}

echo "Name = " . $_SESSION["name"] . "<br>";
echo "ID = " . $_SESSION["id"] . "<br>";
echo "Count = " . $_SESSION["count"] . "<br>";

session_destroy();
?>
