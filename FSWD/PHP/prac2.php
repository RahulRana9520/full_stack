<?php

echo "<h3>Indexed Array</h3>";
$indexArray = array("Apple", "Banana", "Mango");

for ($i = 0; $i < count($indexArray); $i++) {
    echo "Index $i : " . $indexArray[$i] . "<br>";
}

echo "<h3>Associative Array</h3>";
$assocArray = array(
    "name" => "Rahul Rana",
    "age" => 20,
    "city" => "Dehradun"
);

foreach ($assocArray as $key => $value) {
    echo "$key : $value <br>";
}
?>