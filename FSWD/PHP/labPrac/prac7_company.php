<?php
$conn = mysqli_connect("localhost", "root", "", "companys");

if(!$conn){
    die("Connection failed");
}
?>

<h2>Select Department Number</h2>

<form method="post">
    <select name="dno">
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="30">30</option>
    </select>
    <input type="submit" name="search" value="Show Records">
</form>

<?php
if(isset($_POST['search'])){
    $dno = $_POST['dno'];

    $q = "SELECT * FROM PERS WHERE dno='$dno'";
    $result = mysqli_query($conn, $q);

    echo "<h3>Employees in Department $dno</h3>";
    echo "<table border='1'>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>DNO</th>
            </tr>";

    while($row = mysqli_fetch_assoc($result)){
        echo "<tr>
                <td>{$row['id']}</td>
                <td>{$row['name']}</td>
                <td>{$row['dno']}</td>
              </tr>";
    }

    echo "</table>";
}
?>