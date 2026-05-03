<?php
$conn = mysqli_connect("localhost", "root", "", "librarys");

if(!$conn){
    die("Connection failed");
}
?>

<h2>Add Book</h2>
<form method="post">
    Accession No: <input type="number" name="acc"><br>
    Title: <input type="text" name="title"><br>
    Authors: <input type="text" name="authors"><br>
    Edition: <input type="text" name="edition"><br>
    Publisher: <input type="text" name="publisher"><br>
    <input type="submit" name="save" value="Save">
</form>

<h2>Search Book</h2>
<form method="post">
    Title: <input type="text" name="search_title">
    <input type="submit" name="search" value="Search">
</form>

<?php
// Insert Data
if(isset($_POST['save'])){
    $acc = $_POST['acc'];
    $title = $_POST['title'];
    $authors = $_POST['authors'];
    $edition = $_POST['edition'];
    $publisher = $_POST['publisher'];

    $q = "INSERT INTO books VALUES('$acc','$title','$authors','$edition','$publisher')";
    mysqli_query($conn, $q);

    echo "Record Inserted<br>";
}

// Search Data
if(isset($_POST['search'])){
    $title = $_POST['search_title'];

    $q = "SELECT * FROM books WHERE title='$title'";
    $result = mysqli_query($conn, $q);

    echo "<h3>Search Results</h3>";
    echo "<table border='1'>
            <tr>
                <th>Accession No</th>
                <th>Title</th>
                <th>Authors</th>
                <th>Edition</th>
                <th>Publisher</th>
            </tr>";

    while($row = mysqli_fetch_assoc($result)){
        echo "<tr>
                <td>{$row['accession_no']}</td>
                <td>{$row['title']}</td>
                <td>{$row['authors']}</td>
                <td>{$row['edition']}</td>
                <td>{$row['publisher']}</td>
              </tr>";
    }

    echo "</table>";
}
?>