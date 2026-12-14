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
                        <TD><BUTTON onclick="window.location.href='enterInfo.php'" disabled="true">Sign in</BUTTON></TD>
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
            <FORM name="signIn" id="signIn" method="post" action="redirectPage.php">
                <TABLE>
                    <TR>
                        <TD>
                            <!-- SUBSECT: Name (REQ) -->
                            <IMG class="statusIcon" id="nameStat" src="">
                            <LABEL for="inName">Name: </LABEL>
                            <INPUT type="text" id="inName" name="inName">
                            <DIV class="required" id="forName"></DIV>
                        </TD>
                    </TR>
                    <TR>
                        <TD>
                            <!--SUBSECT: User name (REQ) -->
                            <IMG class="statusIcon" id="userNameStat" src="">
                            <LABEL for="inUserName">User  Name: </LABEL>
                            <INPUT type="text" id="inUserName"name="inUser">
                            <DIV class="required" id="forUserName"></DIV>
                        </TD>
                    </TR>
                    <TR>
                        <TD>
                            <!-- SUBSECT: User Email (REQ) -->
                            <IMG class="statusIcon" id="emailStat" src="">
                            <LABEL for="inEmail">Email: </LABEL>
                            <INPUT type="text" id="inEmail" name="inEmail">
                            <DIV class="required" id="forEmail"></DIV>
                        </TD>
                        <TD></TD>
                    </TR>
                    <TR>
                        <TD>
                            <!-- SUBSECT: Date of Birth -->
                            <LABEL for="inDOB">DOB:</LABEL>
                            <INPUT type="date" id="inDOB" name="inDOB">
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
                            <BUTTON onclick="getInput(event)" type="submit" value="submit" class="submitBtn"></BUTTON>
                        </TD>
                    </TR>
                </TABLE>
            </FORM>

            <!--[SECTOR]: Information Display -->
            
            <TEXTAREA ID="infoDisplay" readonly></TEXTAREA>
        </ARTICLE>

        <!--[SECTOR]: Footer -->
         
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