<?php
if(isset($_COOKIE["username"])) {
    echo "Username from cookie: " . $_COOKIE["username"];
} else {
    echo "Cookie not found.";
}
?>