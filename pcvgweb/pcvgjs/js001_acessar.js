//--------------------------------------------------------------
function f001_MostrarDiv(aDiv) {

//---> esconder todos os DIV�s
   document.getElementById('divTelaDados').style.display      = 'none';
   document.getElementById('divAjuda').style.display          = 'none';
   document.getElementById('divAguarde').style.display        = 'none';
   document.getElementById('divMsg').style.display            = 'none';
//---> mostrar o DIV desejado...
   document.getElementById(aDiv).style.display = 'block';
}

//--------------------------------------------------------------
function f001_IniciarTela() {
    var vNickUsr = document.getElementById('txtNickUsr');
    
    vNickUsr.focus();
}

//--------------------------------------------------------------
function f001_VoltaParaTelaEntrada() {
   f001_MostrarDiv('divTelaDados');
}

//--------------------------------------------------------------

function f001_ValidarUsuario(aProximaPagina) {
  
    /// fazer esta rotina ... ver se nick e senha est�o em branco e ver se tem aspadupla ou simples...
    // o aspa dupla � uma function que fica em jsgeral01.js

     var vOK = "S";
     var vCampo, vTemAspas, vTxt, vMsg;

   vTxt = "";  
//---> Criticar o nickname..
   vCampo = document.getElementById('txtNickUsr').value;
   if (vCampo === '') {
       vMsg = 'Nickname não informado';
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
       vOK = "N";
   }
   else {
       vTemAspas = fg_TemAspasSimplesOuDupla(vCampo);
       if (vTemAspas === 'S') {
           vMsg = 'Nickname possui aspa simples e/ou dupla';
           vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
           vOK = "N";
       }
   }

//---> Criticar a senha..
   vCampo = document.getElementById('txtSenha').value;
   if (vCampo === '') {
       vMsg = 'Senha não informada';
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
       vOK = "N";
   }
   else {
       vTemAspas = fg_TemAspasSimplesOuDupla(vCampo);
       if (vTemAspas === 'S') {
           vMsg = 'Senha possui aspa simples e/ou dupla';
           vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
           vOK = "N";
       }
   }

//----
   if (vOK === "S") {
//------> Existe o usu�rio ??
      f001_UsuarioExiste(aProximaPagina);
   }
   else {
      fcvg01_MensagensCliente(vTxt,'f001_MostrarDiv', 'divMsg','f001_MostrarDiv','divTelaDados');
   }

} // end-function f001_ValidarUsuario


//--------------------------------------------------------------
function f001_UsuarioExiste(aProximaPagina) {
   var vNickUsr          = fg_ProcessaCampoDeTexto('txtNickUsr');
   var vSenha            = fg_ProcessaCampoDeTexto('txtSenha');
   var vOpcaoEDados      = "";
   var vCamposFormulario = "";
   var vAux              = "";

//------> Servlet Ajax... ("request")... 
   vCamposFormulario += "&nickusr="     + vNickUsr;
   vCamposFormulario += "&senha="       + vSenha;
   vOpcaoEDados = "opcao=000-usuario" + vCamposFormulario;
   fcvg01_Aguarde('divAguarde');
   f001_MostrarDiv('divAguarde');
   vAux = 'f001_UsuarioExiste_A("' + aProximaPagina  + '")';
   fCvgAjax2(vOpcaoEDados,vAux);
   
}

//--------------------------------------------------------------
function f001_UsuarioExiste_A(aProximaPagina) {

//---> Resultado... ("response")
   var vAux;
   var vMsg        = "";
   var vTxt        = "";   
   var vValidacao  = ""
   var vTotReg     = -1;
   var vNickUsr    = fg_ProcessaCampoDeTexto('txtNickUsr');


//---> Resultado ("response") ... Tem registro para mostrar ?
   vValidacao = fg_PegaValorDoMeuXML("VALIDACAO", gDados);

//---
    if (vValidacao === "true") {       
      vTotReg = fg_PegaValorDoMeuXML("TOTREG", gDados);
      if (vTotReg <= 0) {      
          vMsg = "Usuário " + "<b><font color='#FF0000'>" + vNickUsr + "</font></b>"  + " n�o cadastrado";
          vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
          fcvg01_MensagensCliente(vTxt,'f001_MostrarDiv', 'divMsg','f001_MostrarDiv','divTelaDados');
      } 
      else {     
          f001_UsuarioExiste_B(aProximaPagina);
      }
    }   
    else {       
       //f001_MensagensServidor();
       alert("ZZZ " + gDados)
    }

}

//--------------------------------------------------------------
function f001_UsuarioExiste_B(aProximaPagina) {

    var vNickUsr, vSenhaLida, vSenhaDigitada, vMsg, vTxt;
    
    vMsg           = "";
    vTxt         = "";   
    vSenhaLida     = fg_PegaValorDoMeuXML("SENHAUSR", gDados);
    vSenhaDigitada = fg_ProcessaCampoDeTexto('txtSenha');
    vNickUsr       = fg_ProcessaCampoDeTexto('txtNickUsr');
  

    if (vSenhaDigitada !== vSenhaLida) {
      vMsg = "Senha do usu�rio " + "<b><font color='#FF0000'>" + vNickUsr + "</font></b>"  + " incorreta";
      vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
      fcvg01_MensagensCliente(vTxt,'f001_MostrarDiv', 'divMsg','f001_MostrarDiv','divTelaDados');

      f001_MensagensCliente(vTxt);
   } 
   else {
      f001_QualPaginaMostrar(aProximaPagina); 
   }

   
}

//--------------------------------------------------------------
function f001_QualPaginaMostrar(aProximaPagina) {

// 21/05/2026 - Guigo, esta fun��o  f001_QualPaginaMostrar era para filtrar p�gina dependendo do usu�rio
//             ( no caso, funcion�rio ou colaborador) ... mas nesse seu sistema vamos simplificar e
//             vamos ir direto para p�gina de funcion�rios...

/*   var vNickUsr  = "";

   vNickUsr = fg_PegaValorDoMeuXML("NICKUSR", gDados);

   if (vNickUsr.substring(0,2) === "e_") {
        f001_ApresentarMenu(aProximaPagina, 'tipo2'); // tela para colaboradores... 
   }
   else {
        f001_ApresentarMenu(aProximaPagina, 'tipo1'); // tela para funcion�rios... 
   }                 
 */    

   f001_ApresentarMenu(aProximaPagina, 'tipo1'); 

}

//--------------------------------------------------------------
function f001_ApresentarMenu(aProximaPagina, aInterface) {

   var vNickUsr          = "";
   var vTipoUsr          = "";
   var vNomeUsr          = "";
   var vPerfilUsr        = "";
   var vIdFunc           = "";
   var vEmail            = "";

//------
   vIdFunc  = fg_PegaValorDoMeuXML("IDFUNC", gDados);
//------
   vNickUsr = fg_PegaValorDoMeuXML("NICKUSR", gDados);
//------
   vTipoUsr = fg_PegaValorDoMeuXML("TIPOUSR", gDados);
//------
   vNomeUsr = fg_PegaValorDoMeuXML("NOMEFUNC", gDados);
   if ( (vNomeUsr === "") && (vTipoUsr === "SU") ) { vNomeUsr = "Superusu�rio"; }
//------
   vPerfilUsr = fg_PegaValorDoMeuXML("PERFILUSR", gDados);
//------
   vEmail = fg_PegaValorDoMeuXML("EMAILFUNC", gDados);
//---
   document.getElementById("txtIdFunc").value           = vIdFunc;
   document.getElementById("txtNickUsr").value          = vNickUsr;
   document.getElementById("txtNomeFunc").value         = vNomeUsr;
   document.getElementById("txtPerfilUsr").value        = vPerfilUsr;
   document.getElementById("txtEmail1Usr").value        = vEmail;

//---> OK... usu�rio com permiss�o para acessar...
// 
/////////////////////////////////////////////////////////////////////////
   if (aInterface === 'tipo1') {

      document.fmacessar.action = aProximaPagina + "?op=inicio&tipo=1";
   }
   else {
      document.fmacessar.action = aProximaPagina + "?op=inicio&tipo=2";       
   }
   document.getElementById("fmacessar").submit();                                  
//////////////////////////////////////////////////////////////////////////
}



