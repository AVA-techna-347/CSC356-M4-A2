<?PHP
    $msg = "";
    //NOTE: Check if request was post
    if ($_SERVER["REQUEST_METHOD"] == "POST"){
        require_once "dbConnector.php";
        //NOTE: hold info that user entered
        $userName = $_POST["inUserName"];
        $password = $_POST["inPass"];
        //NOTE: sql statement: looks for username + pass in tbl
        $sql = "SELECT userID FROM `csc356::m4-a2: user info [login]` WHERE userName = '$userName' AND password = '$password'";
        //NOTE: run query
        $result = mysqli_query($dbLink, $sql);
        //NOTE: convert query into array
        $users = mysqli_fetch_array($result);
        //NOTE: check if user logged in correctly / get record back
        if(isset($users)){
            $msg = "[TEST]: login Successful";
            header("Location: Doodle%20Run.php");
        }else{
            $msg = "[TEST]: Failed to log in";
        }
    }
?>
<!DOCTYPE html>
<HTML lang="en">
    <HEAD>
        <META charset="UTF-8">
        <META name="viewport" content="width=device-width, initial-scale=1.0">
        <TITLE>Sign In</TITLE>
        <LINK rel="icon" href="./images/icon/UAT Logo.png">
        <LINK rel="stylesheet" href="paralax.css">
        <LINK rel="stylesheet" href="theme.css">
        <LINK rel="stylesheet" href="toggleTheme.css">
        <LINK rel="stylesheet" href="font.css">
    </HEAD>
    <BODY>

        <!--[SECTOR]: Navigational plane -->

        <NAV>
            <DIV>
                <TABLE>
                    <TR>
                        <DIV class="navHeader" id="homeNav">
                            <IMG id="logo" src="./images/icon/Tech 1-o.png">
                            <H1>ava<SPAN id="logoFont02">Tech</SPAN></H1>
                        </DIV>
                        <TD><BUTTON onclick="window.location.href='index.html'">Home</BUTTON></TD>
                        <TD><BUTTON onclick="window.location.href='Doodle Run.php'">Doodle Run</BUTTON></TD>
                        <TD><BUTTON onclick="window.location.href='signUp.php'">Sign Up</BUTTON></TD>
                        <TD><BUTTON onclick="window.location.href='logIn.php'">Log In</BUTTON></TD>
                        <TD><BUTTON id="themeBtn">Toggle Theme</BUTTON></TD>
                    </TR>
                </TABLE>
            </DIV>
        </NAV>

        <!-- [SECTOR]: Header -->

        <DIV class="headerImg" id="signInHeader">
            <HEADER>
                <H2>Sign In</H2>
            </HEADER>
        </DIV>

        <!-- [SECTOR]: Article-->

        <ARTICLE>
            <IMG class="statusIcon" id="demo" src="./images/icon/status icons/Tech/Yellow Warning [Alert].png">
            <P class="statusDefinition">: Indicates required field</P>

            <!-- [SECTOR]: form -->

            <DIV id="invalMsg"></DIV>
            <P><?PHP echo $msg;?></P>
            <!-- onsubmit="return isValidLogIn()" -->
            <FORM name="logIn" id="logIn" method="post" action="logIn.php">
                <TABLE>
                    <TR>
                        <TD>
                            <!--SUBSECT: User name (REQ) -->
                            <IMG class="statusIcon" id="userNameStat" src="">
                            <LABEL for="inUserName">User  Name: </LABEL>
                            <INPUT type="text" id="inUserName" name="inUserName">
                            <DIV class="required" id="forUserName"></DIV>
                        </TD>
                    </TR>
                    <TR>
                        <TD>
                            <!-- SUBSECT: Password (REQ) -->
                            <IMG class="statusIcon" id="passStat">
                            <LABEL for="inPass">Create Password: </LABEL>
                            <INPUT type="text" id="inPass" name="inPass">
                            <DIV class="required" id="forPass"></DIV>
                        </TD>
                    </TR>
                    <TR>
                        <TD>
                            <!-- SUBSECT: Submit Button -->
                            <BUTTON onclick="getInput(event)" type="submit" value="submit" class="submitBtn">Submit</BUTTON>
                        </TD>
                    </TR>
                </TABLE>
            </FORM>

            <!--[SECTOR]: Information Display -->
            
            <TEXTAREA ID="infoDisplay" readonly></TEXTAREA>
        </ARTICLE>

        <!-- [SECTOR]: Footer -->
         
        <FOOTER>
            <SPAN>
                <DIV class="navHeader" id="homeNav">
                    <IMG id="logo" src="./images/icon/Tech 1-o.png">
                    <H1>ava<SPAN id="logoFont02">Tech</SPAN></H1>
                </DIV>
            </SPAN>
            <SPAN>
                <DIV>
                    <A class="headerLinks" id="uat" HREF="https://www.uat.edu/" onclick="confirmOpen(event, this.href)">UAT</A>
                </DIV>
                <DIV>
                    <A href="contact.html">Contact Me</A>
                </DIV>
            </SPAN>
        </FOOTER>
    </BODY>
    <SCRIPT src="getInput.js"></SCRIPT>
    <SCRIPT src="toggleTheme.js"></SCRIPT>
</HTML>