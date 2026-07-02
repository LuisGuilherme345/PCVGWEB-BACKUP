<div id='divTelaDados' style="display:block; position:relative; background-color:#eeeeee;">
    <form name="fmacessar" id="fmacessar" method='post' action="">
    <p>    
    <Table align="Center" class="tipo03">
        
        <TR>
        
            <TD>
                <Table align="Center" noborder>
                    <TR><TD>
                         <table noborder align="center">
                              <tr><TD><b class='texto-preto-14pt'>Acesso ao Sistema via conta CVG<i>web</i>:</b></TD></tr>
                         </table>
                    </TD></TR>

                    <TR><TD>
                            <table noborder>

                                <tr>
                                    <td><b class='texto-preto-14pt'>Usuário:</b></td>
                                    <td><input type='text' name='txtNickUsr' id='txtNickUsr' value=""   
                                           style="font-size:24px; font-family:Times New Roman;" 
                                           maxlength=15 size=25 onfocus="this.select();">
                                    </td>
                                </tr>
                                <tr>
                                    <td><b class='texto-preto-14pt'>Senha:</b></td>
                                    <td><input type='password' name='txtSenha' id='txtSenha' value=""   
                                           style="font-size:24px; font-family:Times New Roman;" 
                                           maxlength=20 size=20 onfocus="this.select();">
                                    </td>
                                </tr>

                            </table>
                    </TD></TR>

                    <TR><TD align="center">
                       <A href='javascript: f001_ValidarUsuario("../pcvghtml/pcvgmenuopcoes.php")'><img src='../pcvgimg/ok3.bmp' border=0></A>   
                    </TD></TR>
                </Table>
            </TD>
            
            <TD>
               <A class="texto" HREF='pcenajuda02.php'><img src="../pcvgimg/duvida2.jpg" border=0> Ajuda 02 - Esqueceu senha e/ou conta (<i>nickname</i>) ?</A>                
            </TD>    

        </TR>
        <TR>
            <TD colspan='5' align='center'>
               <A class="texto" href='pcenajuda01.php'><img src="../pcvgimg/duvida2.jpg" border=0> Ajuda 01 - Acessar o sistema</A>                
            </TD>    
        </TR>
    </Table>
    <p>        
        
    <input type='hidden' name='txtMsg'              id='txtMsg'               value=''>
    <input type='hidden' name='txtNomeFunc'         id='txtNomeFunc'          value=''>
    <input type='hidden' name='txtPerfilUsr'        id='txtPerfilUsr'         value=''>
    <input type='hidden' name='txtIdFunc'           id='txtIdFunc'            value=''>
    <input type='hidden' name='txtEmail1Usr'        id='txtEmail1Usr'         value=''>
    </form>
    <p>

</div>

<div id='divAjuda' style="display:none; position:relative; background-color:#eeeeee;">
</div>

<div id='divAguarde' style="display:none; position:relative; background-color:#eeeeee;">
</div>

<div id='divMsg' style="display:none; position:relative; background-color:#eeeeee;">
</div>

