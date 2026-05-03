<?php
// Set a cookie (name, value, expiry time)
setcookie("username", "Rahul", time() + 3600); // expires in 1 hour

echo "Cookie has been set.<br>";
echo '<a href="prac2_getcookie.php">Go to Next Page</a>';
?>