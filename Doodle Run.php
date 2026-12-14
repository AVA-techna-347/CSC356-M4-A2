<!DOCTYPE html>
<HTML lang="en">
    <HEAD>
        <META charset="UTF-8">
        <META name="viewport" content="width=device-width, initial-scale=1.0">
        <TITLE>Doodle Run</TITLE>
        <LINK rel="icon" href="./images/icon/UAT Logo.png">
        <LINK rel="stylesheet" href="paralax.css">
        <LINK rel="stylesheet" href="theme.css">
        <LINK rel="stylesheet" href="toggleTheme.css">
        <LINK rel="stylesheet" href="font.css">
    </HEAD>
    <BODY>

        <!-- Navigational plane -->

        <NAV>
            <DIV>
                <TABLE>
                    <TR>
                        <DIV class="navHeader" id="homeNav">
                            <IMG id="logo" src="./images/icon/Tech 1-o.png">
                            <H1>ava<SPAN id="logoFont02">Tech</SPAN></H1>
                        </DIV>
                        <TD><BUTTON onclick="window.location.href='index.html'">Home</BUTTON></TD>
                        <TD><BUTTON onclick="window.location.href='Doodle Run.php'" disabled="true">Doodle Run</BUTTON></TD>
                        <TD><BUTTON onclick="window.location.href='signUp.php'">Sign in</BUTTON></TD>
                        <TD><BUTTON onclick="window.location.href='logIn.php'">Log In</BUTTON></TD>
                        <TD><BUTTON id="themeBtn">Toggle Theme</BUTTON></TD>
                    </TR>
                </TABLE>
            </DIV>
        </NAV>

        <!-- Header -->

        <DIV class="headerImg">
            <VIDEO id="gameVdoHdr" playsinline autoplay loop muted>
                <SOURCE src="videos/Background/Gaming motion picture.mp4" type="video/mp4">
            </VIDEO>
            <HEADER>
                <H2>Doodle Run</H2>
            </HEADER>
        </DIV>

        <!-- Main -->

        <MAIN>
            <TABLE>
                <TR class="containerLR">
                    <TD>

                        <!-- Left Screen -->
                        <SPAN class="left">
                            <H3>Character Creator</H3>
                            <P><!--Explain here--></P>
                            <DIV>
                                <LABEL FOR="inColor">Stroke Color: </LABEL>
                                <INPUT type="color" id="inColor">
                                
                                <LABEL for="inStroke">Line Size: </LABEL>
                                <INPUT type="range" id="inStroke" min="1" max="20" value="7">
                            </DIV>
                            <CANVAS class="characterDraw" id="drawCanvas"></CANVAS>
                            <DIV>
                                <TABLE>
                                    <TR>
                                        <TD>
                                            <IMG class="statusIcon" src="">
                                            <LABEL for="imgName">Name your file: </LABEL>
                                            <INPUT TYPE="text" id="imgName">
                                            <DIV class="required"></DIV>
                                        </TD>
                                        <TD>
                                            <BUTTON ID="useBtn">Use</BUTTON>
                                            <BUTTON id="saveBtn">Save</BUTTON>
                                            <BUTTON id="clearBtn">Clear</BUTTON>
                                        </TD>
                                    </TR>
                                </TABLE>
                            </DIV>
                            <CANVAS id="gameCanvas"></CANVAS>
                        </SPAN>
                    </TD>
                    <TD>

                        <!-- Right Screen -->
                        <SPAN CLASS="right">
                            <H3 class="center">Upload and Choose Image</H3>
                            <P class="center">
                                Feature coming soon!😊
                            </P>
                        </SPAN>
                    </TD>
                </TR>
            </TABLE>
        </MAIN>

        <!-- Footer -->
        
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
    <!-- <SCRIPT src="draw.js"></SCRIPT> -->
    <!-- <SCRIPT src="game.js" type="module"></SCRIPT> -->
    <SCRIPT src="draw + game.js"></SCRIPT>
    <SCRIPT SRC="toggleTheme.js"></SCRIPT>
</HTML>