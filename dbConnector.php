<?PHP
    $dbUsername = "root";
    $dbPass = "";
    $dbServer = "localhost";
    $dbName = "csc356::m4-a2";
    $dbPort = "3306";
    $dbLink = mysqli_connect(hostname: $dbServer, username: $dbUsername, password: $dbPass, database: $dbName);
    if(!$dbLink){
        echo "[TEST] Connection error: unable to connect to database";
    }else{
        echo $dbName;
    }
?>
