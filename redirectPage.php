<?php
    //[DEBUG]:
    if($_SERVER["REQUEST_METHOD"] == "POST"){
        echo "Name: ".$POST["inName"];
        echo "UserName: ".$POST["inUser"];
        echo "Email: ".$POST["inEmail"];
        echo "DoB: ".$POST["inDOB"];
        echo "Password: ".$POST["inPass"];
        //[DEBUG]: header("Location: Doodle Run.php");
        //[DEBUG]: exit();
    }else{
        echo "[!]"." Unable to access page...";
    }
?>