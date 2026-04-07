<!DOCTYPE html>
<html>
<head>
    <title>Get form</title>
</head>
<body>
    <h2>Get form</h2>

    <form method="post" action="">
        <label for="num">Number:</label>
        <input type="number" id="num" name="num" required>
        <br><br>
        <button type="submit">Submit</button>
    </form>

    <?php
    if(isset($_POST['num'])){
        $num = $_POST['num'];
    for($x=0; $x<=10; $x++){
    echo "$num * $x = " . $num*$x . "<br>";
    }
    }
    ?>
</body>
</html>