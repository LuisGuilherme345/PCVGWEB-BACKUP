//--------------------------------------------------------------
function f002_IniciarTela() {
   var k, kFunc, vTxt;
   
   k = gPerfilUsr.indexOf("/SU/");
    if (k === -1) {
      k = gPerfilUsr.indexOf("/FUNCIONARIO-I/"); 
   }
   if (k === -1) {
      k = gPerfilUsr.indexOf("/FUNCIONARIO-A/"); 
   }
   if (k === -1) {
      k = gPerfilUsr.indexOf("/FUNCIONARIO-E/"); 
   }
   kFunc = gPerfilUsr.indexOf("/FUNCIONARIO/"); 

//---> gIdUsr > 0 � um funcion�rio e k = -1 diz que n�o � "super-usuario" ou com permiss�o para incluir/alterar/excluir...
   if ( (gIdUsr > 0) && (k === -1) && (kFunc !==  -1) ) {
      f002_SelectReg(gIdUsr);
   }
   else {
      if (k === -1) {  
         vTxt = "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + "Usuário sem permissão para esta funcionalidade" + "</LI>";
         fcvg01_MensagensCliente_2(vTxt,'divMsg','f002_MostrarDiv');      
      }
      else {
          f002_MostrarDiv('divMenu'); 
      }      
   }
   
}

//--------------------------------------------------------------
function f002_MostrarDiv(aDiv) {
//---> esconder todos os DIV�s
   document.getElementById('divMenu').style.display             = 'none';
   document.getElementById('divTelaDados').style.display        = 'none';
   document.getElementById('divSelectReg').style.display        = 'none';
   document.getElementById('divListaEntidade').style.display    = 'none';
   document.getElementById('divMsg').style.display              = 'none';
   document.getElementById('divAguarde').style.display          = 'none';
//---> mostrar o DIV desejado...
   document.getElementById(aDiv).style.display = 'block';
   
}

//--------------------------------------------------------------
function f002_IrParaMenuOpcoes() {
   document.fmacessar.action = "pcvgmenuopcoes"  + "?op=continua&tipo=1";
}

//--------------------------------------------------------------
function f002_VoltaParaTelaMenu() {
   f002_MostrarDiv('divMenu');
}

//**************************
// INCLUS�O
//**************************

//--------------------------------------------------------------
function f002_RegIncluir() {
   
    f002_MontarMenuTelaInclusao();
    f002_MontarCamposTelaIncAltExcCons('-1', 'INCLUSAO');
    
}

//--------------------------------------------------------------
function f002_MontarMenuTelaInclusao() {
    var vDiv = document.getElementById('divMenuTelaDados');
    var vTxt = "";

    vTxt  = "<Table noborder align='center'>";
    vTxt += "<TR>";
    vTxt += "<TD width='50%' align='center'><A href='javascript: f002_EfetivarInclusao()'>";
    vTxt += "<img src='../pcvgimg/incluir3.bmp' align=left border=0></A>";
    vTxt += "</TD>";
    vTxt += "<TD width='5%'></TD>";
    vTxt += "<TD width='50%' align='center'><A href='javascript: f002_CancelarInclusao()'>";
    vTxt += "<img src='../pcvgimg/cancelar1.bmp' align=left border=0></A>";
    vTxt += "</TD>";
    vTxt += "</TR>";
    vTxt += "</Table>";
//---
    vDiv.innerHTML = vTxt;

}  //end-function f002_MontarMenuTelaInclusao

//--------------------------------------------------------------
function f002_CancelarInclusao() {
    f002_MostrarDiv('divMenu');
}

//--------------------------------------------------------------
function f002_EfetivarInclusao() {
   f002_CriticaFuncionario('INCLUSAO', '-1');
}

//--------------------------------------------------------------
function f002_IncluirFuncionario() {
       
   var vNomeFunc         = fg_ProcessaCampoDeTexto('txtNomeFunc');
   var vEmaiFunc         = fg_ProcessaCampoDeTexto('txtEmailFunc');
   var vObs              = fg_ProcessaCampoDeTexto('txtObs');
   var vMatric           = fg_ProcessaCampoDeTexto('txtMatrFunc');
   var vIdCargo          = document.getElementById('txtIdCargo').value;
   var vNickName         = fg_ProcessaCampoDeTexto('txtNickName');
   var vSenha            = fg_ProcessaCampoDeTexto('txtSenha');
   var vPerfilUsr        = fg_ProcessaCampoDeTexto('txtPerfilUsr');
   var vOpcaoEDados      = "";
   var vCamposFormulario = "";
   var vAux;

   vNomeFunc   = fg_NomeLetraIniMaiDemaisLetrasMin(vNomeFunc);

   vNomeFunc   = fg_Codifica_Pseudo_ISO8859_1(vNomeFunc);
   vEmaiFunc   = fg_Codifica_Pseudo_ISO8859_1(vEmaiFunc);
   vObs        = fg_Codifica_Pseudo_ISO8859_1(vObs);
   vMatric     = fg_Codifica_Pseudo_ISO8859_1(vMatric);
   vNickName   = fg_Codifica_Pseudo_ISO8859_1(vNickName);
   vSenha      = fg_Codifica_Pseudo_ISO8859_1(vSenha);
  
//------> Servlet Ajax... ("request")...
   vCamposFormulario  = "";
   vCamposFormulario += "&nomefunc="    + vNomeFunc;
   vCamposFormulario += "&email="       + vEmaiFunc;
   vCamposFormulario += "&obs="         + vObs;
   vCamposFormulario += "&matric="      + vMatric;
   vCamposFormulario += "&idcargo="     + vIdCargo;
   vCamposFormulario += "&nickname="    + vNickName;
   vCamposFormulario += "&senha="       + vSenha;
   vCamposFormulario += "&perfilusr="   + vPerfilUsr;
   vCamposFormulario += "&idusrinc=" + gIdUsr;
   vCamposFormulario += "&datainc="  + gDataHojeAAAAMMDD;
   vOpcaoEDados = "opcao=003-efetivar-inclusao-funcionario" + vCamposFormulario;
         
   vAux = "f002_IncluirFuncionario_A()";
   fCvgAjax2(vOpcaoEDados,vAux);

} // end-f002_IncluirFuncionario

//--------------------------------------------------------------
function f002_IncluirFuncionario_A() {

   var vValidacao, vMsg, vTxt;
//------
   vValidacao = fg_PegaValorDoMeuXML("VALIDACAO", gDados);

   vTxt = ""; 
   if (vValidacao === "true") {
      vMsg = "Inclus�o OK";
      vTxt += "<LI><img src='../pcvgimg/dedook1-ico.ico' border=0> " + vMsg + "</LI>";
   }  else {
      vMsg = ">>> ERRO ao tentar efetuar inclus�o <<<";
      vTxt += "<LI><img src='../pcvgimg/bomba1-ico.ico' border=0> " + vMsg + "</LI>";
   }

   fcvg01_MensagensCliente(vTxt,'f002_MostrarDiv', 'divMsg','f002_MostrarDiv','divMenu');        


} // end-function f002_IncluirFuncionario_A


//**************************
// ALTERA��O
//**************************
//
//--------------------------------------------------------------
function f002_RegAlterar(aId, aNumLinTable) {
    f002_MontarMenuTelaAlteracao(aNumLinTable);
    f002_MontarCamposTelaIncAltExcCons(aId, 'ALTERACAO');
}

//--------------------------------------------------------------
function f002_MontarMenuTelaAlteracao(aNumLinTable) {
    var vDiv = document.getElementById('divMenuTelaDados');
    var vTxt = "";

    vTxt  = "<Table noborder align='center'>";
    vTxt += "<TR>";
    vTxt += "<TD width='50%' align='center'><A href='javascript: f002_EfetivarAlteracao(" + aNumLinTable + ")'>";
    vTxt += "<img src='../pcvgimg/alterar2.bmp' align=left border=0></A>";
    vTxt += "</TD>";
    vTxt += "<TD width='5%'></TD>";
    vTxt += "<TD width='50%' align='center'><A href='javascript: f002_CancelarAlteracao()'>";
    vTxt += "<img src='../pcvgimg/cancelar2.bmp' align=left border=0></A>";
    vTxt += "</TD>";
    vTxt += "</TR>";
    vTxt += "</Table>";
//---
    vDiv.innerHTML = vTxt;

}  //end-function f002_MontarMenuTelaAlteracao

//--------------------------------------------------------------
function f002_CancelarAlteracao() {
    f002_MostrarDiv('divSelectReg');
}

//--------------------------------------------------------------
function f002_EfetivarAlteracao(aNumLinTable) {
   f002_CriticaFuncionario('ALTERACAO', aNumLinTable);
}

//--------------------------------------------------------------
function f002_AlterarFuncionario(aNumLinTable) {
       
   var vIdFunc           = document.getElementById('txtIdFunc').value;  // n�o altera chave prim�ria nunca !!!
   var vNomeFunc         = fg_ProcessaCampoDeTexto('txtNomeFunc');
   var vEmailFunc        = fg_ProcessaCampoDeTexto('txtEmailFunc');
   var vObs              = fg_ProcessaCampoDeTexto('txtObs');
   var vMatric           = fg_ProcessaCampoDeTexto('txtMatrFunc');
   var vIdCargo          = document.getElementById('txtIdCargo').value;
   var vNickName         = fg_ProcessaCampoDeTexto('txtNickName');
   var vSenha            = fg_ProcessaCampoDeTexto('txtSenha');
   var vPerfilUsr        = fg_ProcessaCampoDeTexto('txtPerfilUsr');
   var vOpcaoEDados      = "";
   var vCamposFormulario = "";
   var vAux;

   vNomeFunc   = fg_NomeLetraIniMaiDemaisLetrasMin(vNomeFunc);

   vNomeFunc   = fg_Codifica_Pseudo_ISO8859_1(vNomeFunc);
   vEmailFunc  = fg_Codifica_Pseudo_ISO8859_1(vEmailFunc);
   vObs        = fg_Codifica_Pseudo_ISO8859_1(vObs);
   vMatric     = fg_Codifica_Pseudo_ISO8859_1(vMatric);
   vNickName   = fg_Codifica_Pseudo_ISO8859_1(vNickName);
   vSenha      = fg_Codifica_Pseudo_ISO8859_1(vSenha);
  
//------> Servlet Ajax... ("request")...
   vCamposFormulario  = "";
   vCamposFormulario += "&idfunc="      + vIdFunc;
   vCamposFormulario += "&nomefunc="    + vNomeFunc;
   vCamposFormulario += "&email="       + vEmailFunc;
   vCamposFormulario += "&obs="         + vObs;
   vCamposFormulario += "&matric="      + vMatric;
   vCamposFormulario += "&idcargo="     + vIdCargo;
   vCamposFormulario += "&nickname="    + vNickName;
   vCamposFormulario += "&senha="       + vSenha;
   vCamposFormulario += "&perfilusr="   + vPerfilUsr;
   vCamposFormulario += "&idusralt="    + gIdUsr;
   vCamposFormulario += "&dataalt="     + gDataHojeAAAAMMDD;
   vOpcaoEDados = "opcao=005-efetivar-alteracao-funcionario" + vCamposFormulario;
         
   vAux = "f002_AlterarFuncionario_A(" + aNumLinTable + ")";
   fCvgAjax2(vOpcaoEDados,vAux);

} // end-f002_AlterarFuncionario

//--------------------------------------------------------------
function f002_AlterarFuncionario_A(aNumLinTable) {

   var vValidacao, vMsg, vTxt;
//------
   vValidacao = fg_PegaValorDoMeuXML("VALIDACAO", gDados);

   vTxt = ""; 
   if (vValidacao === "true") {
      vMsg = "Altera��o OK";
      vTxt += "<LI><img src='../pcvgimg/dedook1-ico.ico' border=0> " + vMsg + "</LI>";
      f_AlteraEventualDadoEmSelectReg(aNumLinTable);
   }  else {
      vMsg = ">>> ERRO ao tentar efetuar altera��o <<<";
      vTxt += "<LI><img src='../pcvgimg/bomba1-ico.ico' border=0> " + vMsg + "</LI>";
   }

   fcvg01_MensagensCliente(vTxt,'f002_MostrarDiv', 'divMsg','f002_MostrarDiv','divSelectReg');        


} // end-function f002_AlterarFuncionario_A

//--------------------------------------------------------------
function f_AlteraEventualDadoEmSelectReg(aNumLinTable) {
       
   var vNomeFunc  = fg_ProcessaCampoDeTexto('txtNomeFunc');
   var vMatric    = fg_ProcessaCampoDeTexto('txtMatrFunc');
   var vCargo     = document.getElementById('txtCargo').value;
  
   var vDiv, vAux;

   vNomeFunc   = fg_NomeLetraIniMaiDemaisLetrasMin(vNomeFunc);

//--- matricula em selectreg...
   vAux           = "divSelMatrFunc_" + aNumLinTable;
   vDiv           = document.getElementById(vAux);
   vDiv.innerHTML = vMatric;

//--- nome em selectreg...
   vAux           = "divSelNomeFunc_" + aNumLinTable;
   vDiv           = document.getElementById(vAux);
   vDiv.innerHTML = vNomeFunc;

//--- cargo em selectreg...
   vAux           = "divSelCargoFunc_" + aNumLinTable;
   vDiv           = document.getElementById(vAux);
   vDiv.innerHTML = vCargo;

} // end-function f_AlteraEventualDadoEmSelectReg


//**************************
// EXCLUS�O
//**************************
//
//--------------------------------------------------------------
function f002_RegExcluir(aId, aNumLinTable) {
    f002_MontarMenuTelaExclusao(aNumLinTable);
    f002_MontarCamposTelaIncAltExcCons(aId, 'EXCLUSAO');
}


//--------------------------------------------------------------
function f002_MontarMenuTelaExclusao(aNumLinTable) {
    var vDiv = document.getElementById('divMenuTelaDados');
    var vTxt = "";

    vTxt  = "<Table noborder align='center'>";
    vTxt += "<TR>";
    vTxt += "<TD width='50%' align='center'><A href='javascript: f002_EfetivarExclusao(" + aNumLinTable + ")'>";
    vTxt += "<img src='../pcvgimg/excluir2.bmp' align=left border=0></A>";
    vTxt += "</TD>";
    vTxt += "<TD width='5%'></TD>";
    vTxt += "<TD width='50%' align='center'><A href='javascript: f002_CancelarExclusao()'>";
    vTxt += "<img src='../pcvgimg/cancelar3.bmp' align=left border=0></A>";
    vTxt += "</TD>";
    vTxt += "</TR>";
    vTxt += "</Table>";
//---
    vDiv.innerHTML = vTxt;

}  //end-function f002_MontarMenuTelaExclusao

//--------------------------------------------------------------
function f002_CancelarExclusao() {
    f002_MostrarDiv('divSelectReg');
}

//--------------------------------------------------------------
function f002_EfetivarExclusao(aNumLinTable) {
   // aqui seria pedir pra confirmar a exclus�o...
   // depois excluir o funcionario n�o s� na tabela CVG001,
   // mas tbm em outras tabelas em que este funcion�rio aparece citado...
   // por isso vamos deixar esta op��o para depois...
}

//**************************
// CONSULTA
//**************************
//--------------------------------------------------------------
function f002_RegConsultar(aId) {
    f002_MontarMenuTelaConsulta();
    f002_MontarCamposTelaIncAltExcCons(aId, 'CONSULTA');
}

//--------------------------------------------------------------
function f002_FinalizarConsulta() {
    f002_MostrarDiv('divSelectReg');
}

//--------------------------------------------------------------
function f002_MontarMenuTelaConsulta() {
    var vDiv = document.getElementById('divMenuTelaDados');
    var vTxt = "";

    vTxt  = "<Table noborder align='center'>";
    vTxt += "<TR>";
    vTxt += "<TD width='50%' align='center'><A href='javascript: f002_FinalizarConsulta()'>";
    vTxt += "<img src='../pcvgimg/ok1.bmp' align=left border=0></A>";
    vTxt += "</TD>";
    vTxt += "</TR>";
    vTxt += "</Table>";
//---
    vDiv.innerHTML = vTxt;
}


//****************************************************************
// Rotinas de gerenciamento de sub-telas e alguns dados informados
//****************************************************************
//

//--------------------------------------------------------------
function f002_SubMenuClicado(aNumClicado) {
    f002_CamposDinamicosParaMostrar();    
    f002_RefazerAbas(aNumClicado);
    f002_MostrarAba(aNumClicado);
}

//--------------------------------------------------------------
function f002_CamposDinamicosParaMostrar() {
    var vDiv, vTxt;
    var vNomeFunc = document.getElementById('txtNomeFunc');
    var vMatric   = document.getElementById('txtMatrFunc');
    var vNickName = "";    
//---
    if (vNomeFunc !==  null) {
       vNomeFunc = fg_ProcessaCampoDeTexto('txtNomeFunc'); 
       vDiv   = document.getElementById('divNomeFunc2');
       vTxt = "<font color='#0000FF'><b>" + vNomeFunc + "</b></font>";
       vDiv.innerHTML = vTxt;
    } 
}


//--------------------------------------------------------------
function f002_RefazerAbas(aNumAbaLigada) {
    var vDiv   = document.getElementById('divAbasDeDados');
    var vTxt = "";

    vTxt  = "<HR>";
    vTxt += "<Table noborder>";
    vTxt += "<TR>";
//---
    vTxt += "<TD valign='top'>"
    if (aNumAbaLigada === 1) {
       vTxt += "<img src='../pcvgimg/bt01lig_dadospessoais.png' border=0>";
    }
    else {
       vTxt += "<A href='javascript: f002_SubMenuClicado(1)'>";
       vTxt += "<img src='../pcvgimg/bt01des_dadospessoais.png' border=0>";
       vTxt += "</A>";
    }
    vTxt += "</TD>";
//---
    vTxt += "<TD valign='top'>"
    if (aNumAbaLigada === 2) {
       vTxt += "<img src='../pcvgimg/bt01lig_dadosfuncionais.png' border=0>";
    }
    else {
       vTxt += "<A href='javascript: f002_SubMenuClicado(2)'>";
       vTxt += "<img src='../pcvgimg/bt01des_dadosfuncionais.png' border=0>";
       vTxt += "</A>";
    }
    vTxt += "</TD>";
//---
    vTxt += "</TR>";
    vTxt += "</Table>";
    vTxt += "<HR>";
//---
    vDiv.innerHTML = vTxt;

}

//--------------------------------------------------------------
function f002_MostrarAba(aNumAba) {

    var vDivAba = new Array();
    var i       = 0;
    var vAba    = '';

    vDivAba[1] = 'divDadosPessoais';
    vDivAba[2] = 'divDadosFuncionais';

    var vMaximoDeAbas = 2;

//---> esconder todas abas de dados...
   for (i = 1; i <= vMaximoDeAbas; i++) {
      document.getElementById(vDivAba[i]).style.display = 'none';
   }
//---> mostrar a aba (DIV) desejada...
   document.getElementById(vDivAba[aNumAba]).style.display = 'block';

}

//--------------------------------------------------------------
function f002_LigarOuDesligarOpcoes(aCheckBox) {

   if (aCheckBox === "opSuperUsuario") {   
      if (document.getElementById('opSuperUsuario').checked === true) { 
         document.getElementById('opFuncionario').checked   = false;
         document.getElementById('opFuncionario_I').checked = false;
         document.getElementById('opFuncionario_A').checked = false;
         document.getElementById('opFuncionario_E').checked = false;
      }         
   }

   f002_SetarVarPerfilUsr();

}  // end-function f002_LigarOuDesligarOpcoes

//--------------------------------------------------------------
function f002_ClicouCheckBox(aCheckBox) {
    
   var vChecked;

   vChecked = fg_CheckBoxEstaChecked(aCheckBox);

   if (vChecked === "N") {
      document.getElementById(aCheckBox).checked = true;
   } else {
      document.getElementById(aCheckBox).checked = false;
   }

   f002_SetarVarPerfilUsr();

} // end-function f002_ClicouCheckBox

//--------------------------------------------------------------
function f002_SetarVarPerfilUsr() {
  var vPerfilUsr, vEhSU;
  
  vPerfilUsr = "";
  vEhSU      = "N";

  if (document.getElementById('opSuperUsuario').checked === true) {
     vPerfilUsr += "/SU/";
     vEhSU       = "S";
  } 
  if ((vEhSU === "N") && (document.getElementById('opFuncionario').checked === true)) {
     vPerfilUsr += "/FUNCIONARIO/";
  } 
  if ((vEhSU === "N") && (document.getElementById('opFuncionario_I').checked === true)) {
     vPerfilUsr += "/FUNCIONARIO-I/";
  } 
  if ((vEhSU === "N") && (document.getElementById('opFuncionario_A').checked === true)) {
     vPerfilUsr += "/FUNCIONARIO-A/";
  } 
  if ((vEhSU === "N") && (document.getElementById('opFuncionario_E').checked === true)) {
     vPerfilUsr += "/FUNCIONARIO-E/";
  } 

  document.getElementById('txtPerfilUsr').value = vPerfilUsr;

} // end-f002_SetarVarPerfilUsr   


//****************************************************
// Rotinas de INCLUS�O, ALETRA��O, EXCLUS�O e CONSULTA
//****************************************************
//
//--------------------------------------------------------------
function f002_MontarCamposTelaIncAltExcCons(aIdFunc, aOperacao) {

    var vOpcaoEDados, vCamposFormulario, vAux;

//---
    if (aOperacao === "INCLUSAO") {
       f002_MontarCamposTelaIncAltExcCons_A(aIdFunc, aOperacao);
    }
    else if ( (aOperacao === "ALTERACAO") || (aOperacao === "EXCLUSAO") || (aOperacao === "CONSULTA") ) {
                  
       vCamposFormulario  = "";
       vCamposFormulario += "&idfunc="       + aIdFunc;
       vCamposFormulario += "&nomefunclst="  + "";
       vCamposFormulario += "&desccargolst=" + "";
       vCamposFormulario += "&ordenacao="    + "";
       vOpcaoEDados = "opcao=004-listar-funcionario" + vCamposFormulario;
       fcvg01_Aguarde('divAguarde');
       f002_MostrarDiv('divAguarde');
       vAux = aIdFunc + "," + "'" + aOperacao + "'";
       vAux = "f002_MontarCamposTelaIncAltExcCons_A(" + vAux + ")";
       fCvgAjax2(vOpcaoEDados,vAux);
    }

} // end-function f002_MontarCamposTelaIncAltExcCons


//--------------------------------------------------------------
function f002_MontarCamposTelaIncAltExcCons_A(aIdFunc, aOperacao) {
    
    var k, vRegistro, kIndPerfil, kInddPerfil2, vAux, vAux2;
    var vValidacao, vDiv, vTxt;
    var vIdFunc, vMatrFunc, vNomeFunc, vEmailFunc, vIdCargo, vCargo;
    var vPerfilUsr, vNickUsr, vSenha, vConfSenha, vObsUsr;

    vIdFunc               = aIdFunc;
    vMatrFunc             = "";
    vNomeFunc             = "";
    vEmailFunc            = "";
    vIdCargo              = -1;
    vCargo                = "";
    vPerfilUsr            = "";
    vNickUsr              = "";
    vSenha                = "";
    vConfSenha            = "";
    vObsUsr               = "";

//---> Alterar, Excluir ou Consultar ? SE sim, vai pegar somente 1 funcion�rio
    if (aOperacao !==  'INCLUSAO') {
       vValidacao = fg_PegaValorDoMeuXML("VALIDACAO", gDados);
       if (vValidacao === "true") {
          vAux      = "REG 1";  /// pois s� pega 1 funcionario para alterar, ou excluir ou consultar
          vRegistro = fg_PegaValorDoMeuXML(vAux, gDados);

          vAux = fg_PegaValorDoMeuXML("IDPESSOA", vRegistro);
          if (vAux === "null") { vAux = "-1"; }  vIdFunc = vAux;

          vAux = fg_PegaValorDoMeuXML("MATRFUNC", vRegistro);
          if (vAux === "null") { vAux = ""; }    vMatrFunc = vAux;
          
          vAux = fg_PegaValorDoMeuXML("NOMEFUNC", vRegistro);
          if (vAux === "null") { vAux = ""; }    vNomeFunc = vAux;

          vAux = fg_PegaValorDoMeuXML("EMAILFUNC", vRegistro);
          if (vAux === "null") { vAux = ""; }    vEmailFunc = vAux;

          vAux = fg_PegaValorDoMeuXML("IDCARGO", vRegistro);
          if ( (vAux === "null") || (vAux === "") ) { vAux = "-1"; }  vIdCargo = vAux;
          
          vAux = fg_PegaValorDoMeuXML("DESCCARGO", vRegistro);
          if (vAux === "null") { vAux = ""; }    vCargo = vAux;

          vAux = fg_PegaValorDoMeuXML("PERFILUSR", vRegistro);
          if (vAux === "null") { vAux = ""; }    vPerfilUsr = vAux;

          vAux = fg_PegaValorDoMeuXML("NICKUSR", vRegistro);
          if (vAux === "null") { vAux = ""; }  vNickUsr = vAux;

          vAux = fg_PegaValorDoMeuXML("SENHAUSR", vRegistro);
          if (vAux === "null") { vAux = ""; }  vSenha = vAux;
          vConfSenha = vSenha;

          vAux = fg_PegaValorDoMeuXML("OBSUSR", vRegistro);
          if (vAux === "null") { vAux = ""; }  vObsUsr = vAux;

       }
    }

//---> Preenche a tela com os dados atuais...
//---
    vDiv = document.getElementById('divNomeFunc');
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       kIndPerfil  = gPerfilUsr.indexOf("/SU/");
       kIndPerfil2 = gPerfilUsr.indexOf("/FUNCIONARIO-A/");
       if ( (kIndPerfil === -1) && (kIndPerfil2 === -1) ) {
          vTxt  = "<b class='texto-azul-14pt'>" + vNomeFunc + "</b>";
          vTxt += "<input type=hidden id=txtNomeFunc value='" + vNomeFunc + "' maxlength=70 size=70>";
       }
       else {
          vTxt  = "<input type=text id=txtNomeFunc value='" + vNomeFunc + "' ";
          vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=70 size=70 onfocus=\"this.select();\">";
       }
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + vNomeFunc + "</b>";       
    }
    vDiv.innerHTML = vTxt;
//---
    vDiv   = document.getElementById('divEmailFunc');
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       kIndPerfil  = gPerfilUsr.indexOf("/SU/");
       kIndPerfil2 = gPerfilUsr.indexOf("/FUNCIONARIO-A/");
       if ( (kIndPerfil === -1) && (kIndPerfil2 === -1) ) {
          vTxt  = "<b class='texto-azul-14pt'>" + vEmailFunc + "</b>";
          vTxt += "<input type=hidden id=txtEmailFunc value='" + vEmailFunc + "' maxlength=70 size=70>";
       }
       else {
          vTxt  = "<input type=text id=txtEmailFunc value='" + vEmailFunc + "' ";
          vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=50 size=60 onfocus=\"this.select();\">";
       }
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + vEmailFunc + "</b>";       
    }
    vDiv.innerHTML = vTxt;
//---
    vDiv   = document.getElementById('divObs');
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       kIndPerfil  = gPerfilUsr.indexOf("/SU/");
       kIndPerfil2 = gPerfilUsr.indexOf("/FUNCIONARIO-A/");
       if ( (kIndPerfil === -1) && (kIndPerfil2 === -1) ) {
          vTxt  = "<b class='texto-azul-14pt'>" + vObsUsr + "</b>";
          vTxt += "<input type=hidden id=txtObs value='" + vObsUsr + "' maxlength=100 size=100>";
       }
       else {
          vTxt  = "<input type=text id=txtObs value='" + vObsUsr + "' ";
          vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=100 size=100 onfocus=\"this.select();\">";
       }
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + vObsUsr + "</b>";       
    }
    vDiv.innerHTML = vTxt;
//---
    vDiv = document.getElementById('divNomeFunc2');
    vTxt = "<b class='texto-azul-14pt'>" + vNomeFunc + "</b>";
    vDiv.innerHTML = vTxt;
//---
    vDiv   = document.getElementById('divMatric').innerHTML = "<input type='text' id='txtMatric' name='txtMatric' size='6' maxlength='6' inputmode='numeric' oninput='f002_AjustarMatriculaFuncionario()' onblur='f002_FormatarMatriculaFuncionario()'>";
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       kIndPerfil  = gPerfilUsr.indexOf("/SU/");
       kIndPerfil2 = gPerfilUsr.indexOf("/FUNCIONARIO-A/");
       if ( (kIndPerfil === -1) && (kIndPerfil2 === -1) ) {
          vTxt  = "<b class='texto-azul-14pt'>" + vMatrFunc + "</b>";
          vTxt += "<input type=hidden id=txtMatrFunc value='" + vMatrFunc + "' maxlength=6 size=6>";
       }
       else {
          vTxt  = "<input type=text id=txtMatrFunc value='" + vMatrFunc + "' ";
          vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=6 size=6 onfocus=\"this.select();\">";
       }
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + vMatrFunc + "</b>";
    }
    vDiv.innerHTML = vTxt;
//---
    vDiv   = document.getElementById('divCargo');
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       kIndPerfil  = gPerfilUsr.indexOf("/SU/");
       kIndPerfil2 = gPerfilUsr.indexOf("/FUNCIONARIO-A/");
       if ( (kIndPerfil === -1) && (kIndPerfil2 === -1) ) {
          vTxt  = "<b class='texto-azul-14pt'>" + vCargo + "</b>";
          vTxt += "<input type=hidden id=txtCargo value='" + vCargo + "' maxlength=30 size=30>";
       }
       else {
          vTxt  = "<A href=\"javascript: f000b_BotaoCargo()\"> <img src=\"../pcvgimg/listavalores5.bmp\" border=0></A> ";
          vTxt += "<A href=\"javascript: f000b_ZerarCargo()\"> <img src=\"../pcvgimg/borracha1.bmp\" border=0></A> ";
          vTxt += "<input type=text id=txtCargo value='" + vCargo + "' ";
          vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=30 size=30 onfocus=\"this.blur();\">";
       }
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + vCargo + "</b>";
    }
    vDiv.innerHTML = vTxt;
      
//---
    vDiv   = document.getElementById('divNickname');
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       vTxt  = "<input type=text id=txtNickName value='" + vNickUsr + "' ";
       vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=15 size=15 onfocus=\"this.select();\">";
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + vNickUsr + "</b>";
    }
    vDiv.innerHTML = vTxt;
//---
    vDiv   = document.getElementById('divSenha');
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       vTxt  = "<input type=password id=txtSenha value='" + vSenha + "' ";
       vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=15 size=15 onfocus=\"this.select();\">";
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + "***************" + "</b> ";
    }
    vDiv.innerHTML = vTxt;

//---
    vDiv   = document.getElementById('divConfSenha');
    if ( (aOperacao === 'INCLUSAO') || (aOperacao === 'ALTERACAO') ) {
       vTxt  = "<input type=password id=txtConfSenha value='" + vConfSenha + "' ";
       vTxt += "style='font-size:24px; font-family:Times New Roman;' maxlength=15 size=15 onfocus=\"this.select();\">";
    }
    else {
       vTxt = "<b class='texto-azul-14pt'>" + "***************" + "</b> ";
    }
    vDiv.innerHTML = vTxt;

//---
    vDiv   = document.getElementById('divPerfilUsr');
 
    if ( ((aOperacao === 'INCLUSAO')        || (aOperacao === 'ALTERACAO')) && 
         ((gPerfilUsr.indexOf("/SU/") >= 0) || (gPerfilUsr.indexOf("/FUNCIONARIO-A/") >= 0)) ) {
            
       if ( (aOperacao === 'ALTERACAO') && (vPerfilUsr.indexOf("/SU/") >= 0) ) { vAux = "checked "} else { vAux = " " } 
       vTxt  = "<input type='checkbox' id='opSuperUsuario' name ='opSuperUsuario' value='/SU/' " + vAux;       
       vTxt += " onclick='f002_LigarOuDesligarOpcoes(\"opSuperUsuario\")'> ";
       vTxt += " <A class='hiperlink-1' href='javascript: ";
       vTxt += " f002_ClicouCheckBox(\"opSuperUsuario\"); ";
       vTxt += " f002_LigarOuDesligarOpcoes(\"opSuperUsuario\")";
       vTxt += "'>Superusu�rio</A><br>";      
       
       if ( (aOperacao === 'ALTERACAO') && (vPerfilUsr.indexOf("/FUNCIONARIO/") >= 0) ) { vAux = "checked "} else { vAux = " " } 
       vTxt += "<input type='checkbox' id='opFuncionario' name ='opFuncionario' value='/FUNCIONARIO/' " + vAux;       
       vTxt += " onclick='f002_LigarOuDesligarOpcoes(\"opSuperUsuario\")'> ";       
       vTxt += " <A class='hiperlink-1' href='javascript: f002_ClicouCheckBox(\"opFuncionario\")'>Funcion�rio</A><br>";      

       if ( (aOperacao === 'ALTERACAO') && (vPerfilUsr.indexOf("/FUNCIONARIO-I/") >= 0) ) { vAux = "checked "} else { vAux = " " } 
       vTxt += "<input type='checkbox' id='opFuncionario_I' name ='opFuncionario_I' value='/FUNCIONARIO-I/' " + vAux;       
       vTxt += " onclick='f002_LigarOuDesligarOpcoes(\"opSuperUsuario\")'> ";       
       vTxt += " <A class='hiperlink-1' href='javascript: f002_ClicouCheckBox(\"opFuncionario_I\")'>Funcion�rio - Incluir</A><br>";      

       if ( (aOperacao === 'ALTERACAO') && (vPerfilUsr.indexOf("/FUNCIONARIO-A/") >= 0) ) { vAux = "checked "} else { vAux = " " } 
       vTxt += "<input type='checkbox' id='opFuncionario_A' name ='opFuncionario_A' value='/FUNCIONARIO-A/' " + vAux;       
       vTxt += " onclick='f002_LigarOuDesligarOpcoes(\"opSuperUsuario\")'> ";       
       vTxt += " <A class='hiperlink-1' href='javascript: f002_ClicouCheckBox(\"opFuncionario_A\")'>Funcion�rio - Alterar</A><br>";      

       if ( (aOperacao === 'ALTERACAO') && (vPerfilUsr.indexOf("/FUNCIONARIO-E/") >= 0) ) { vAux = "checked "} else { vAux = " " } 
       vTxt += "<input type='checkbox' id='opFuncionario_E' name ='opFuncionario_E' value='/FUNCIONARIO-E/' " + vAux;       
       vTxt += " onclick='f002_LigarOuDesligarOpcoes(\"opSuperUsuario\")'> ";       
       vTxt += " <A class='hiperlink-1' href='javascript: f002_ClicouCheckBox(\"opFuncionario_E\")'>Funcion�rio - Excluir</A><br>";            
    }
    else {
       vTxt = "";
       k = vPerfilUsr.indexOf("/SU/");
       if (k >= 0) {
           vTxt = "Super Usu�rio";
       } else {
           k = vPerfilUsr.indexOf("/FUNCIONARIO/");
           if (k >= 0) {
              vTxt += " - FUNCIONARIO"; 
           }
           k = vPerfilUsr.indexOf("/FUNCIONARIO-I/");
           if (k >= 0) {
              vTxt += " - FUNCIONARIO (incluir)"; 
           }
           k = vPerfilUsr.indexOf("/FUNCIONARIO-A/");
           if (k >= 0) {
              vTxt += " - FUNCIONARIO (alterar)"; 
           }
           k = vPerfilUsr.indexOf("/FUNCIONARIO-E/");
           if (k >= 0) {
              vTxt += " - FUNCIONARIO (excluir)"; 
           }

       }
       vTxt = "<b class='texto-azul-14pt'>" + vTxt + "</b>";

    }
    vDiv.innerHTML = vTxt;
    
//---

    vDiv  = document.getElementById('divID');
    vTxt += "<input type='hidden' id='txtIdFunc'     value='" + aIdFunc +  "'>";
    vTxt += "<input type='hidden' id='txtIdCargo'    value='" + vIdCargo + "'> ";
    vTxt += "<input type='hidden' id='txtPerfilUsr'  value='" + vPerfilUsr + "'> ";
    vDiv.innerHTML = vTxt;

//---> Mostrar tela...
    f002_SubMenuClicado(1);
 
    f002_MostrarDiv('divTelaDados');

} // end-function f002_MontarCamposTelaIncAltExcCons_A



//--------------------------------------------------------------
function f002_CriticaFuncionario(aOperacao, aNumLinhaTable) {

   var vOK, vTxt, vMsg;

   var vNomeFunc   = fg_ProcessaCampoDeTexto('txtNomeFunc');
   var vMatric     = fg_ProcessaCampoDeTexto('txtMatrFunc');
   var vEmail1     = fg_ProcessaCampoDeTexto('txtEmailFunc');
   var vObs        = fg_ProcessaCampoDeTexto('txtObs');
   var vIdCargo    = document.getElementById('txtIdCargo').value;
   var vCargo      = fg_ProcessaCampoDeTexto('txtCargo');
   var vNickUsr    = fg_ProcessaCampoDeTexto('txtNickName');
   var vSenha      = document.getElementById('txtSenha').value;
   var vConfSenha  = document.getElementById('txtConfSenha').value;

   vOK    = true;
   vTxt = "";
   vMsg   = "";

 //--- Nome
   if (vNomeFunc === "") {
      vOK    = false;
      vMsg   = "Nome do funcion�rio n�o pode estar vazio";
     vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
   }

 //--- Matr�cula
   if (vMatric === "") {
      vOK     = false;
      vMsg    = "Matr�cula do funcion�rio n�o pode estar vazia";
      vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
    }

 //--- Cargo
    if ((vIdCargo === "") || (vIdCargo === "-1") || (vCargo === "")) {
       vOK     = false;
       vMsg    = "Cargo do funcion�rio n�o pode estar vazio, selecione um clicando no �cone indicado";
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
    }

 //--- Email
    if (vEmail1 === "") {
       vOK     = false;
       vMsg    = "E-Mail do funcion�rio n�o pode estar vazio";
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
    }

 //--- Nickname / usu�rio
    if (vNickUsr === "") {
       vOK     = false;
       vMsg    = "NickName do funcion�rio n�o pode estar vazio";
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
    }

 //--- Senha
    if (vSenha === "") {
       vOK     = false;
       vMsg    = "Senha do funcion�rio n�o pode estar vazia";
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
    }

 //--- Confirma��o da senha
    if (vConfSenha === "") {
       vOK     = false;
       vMsg    = "Por favor, confirme a senha";
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
    }

    if ((vSenha !== "") && (vConfSenha !== "") && (vSenha !== vConfSenha)) {
       vOK     = false;
       vMsg    = "A senha e a confirma��o da senha est�o diferentes";
       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
    }

 //--- Pelo menos um perfil
 //    opSuperusuario e demais s� v�o aparecer para incluir ou para alterar para quem tem permisss�o
    const vExisteCheckBox = document.querySelector('#opSuperUsuario');
    if (vExisteCheckBox !== null) {
       if (f002_PegarPerfilFuncionario() === "") {
          vOK     = false;
          vMsg    = "Informe pelo menos um perfil de acesso para o funcion�rio";
         vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
       }
    }

//---
    if (vOK === false) {
       fcvg01_MensagensCliente(vTxt,'f002_MostrarDiv', 'divMsg','f002_MostrarDiv','divTelaDados');
    }
    else {
       f002_JaEstaCadastrado(aOperacao, aNumLinhaTable);       
    }
//---

} // end-function f002_CriticaFuncionario

//--------------------------------------------------------------
function f002_JaEstaCadastrado(aOperacao, aNumLinhaTable) {
   var vNomeFunc         = fg_ProcessaCampoDeTexto('txtNomeFunc');
   var vEmail            = fg_ProcessaCampoDeTexto('txtEmailFunc');
   var vMatric           = fg_ProcessaCampoDeTexto('txtMatrFunc');
   var vNickName         = fg_ProcessaCampoDeTexto('txtNickName');
   var vOpcaoEDados      = "";
   var vCamposFormulario = "";
   var vAux;

   vNomeFunc   = fg_NomeLetraIniMaiDemaisLetrasMin(vNomeFunc);
   vNomeFunc   = fg_Codifica_Pseudo_ISO8859_1(vNomeFunc);
   vEmail      = fg_Codifica_Pseudo_ISO8859_1(vEmail);
   vMatric     = fg_Codifica_Pseudo_ISO8859_1(vMatric);
   vNickName   = fg_Codifica_Pseudo_ISO8859_1(vNickName);

//------> Servlet Ajax... ("request")... 
   vCamposFormulario  = "";
   vCamposFormulario += "&nomefunc="    + vNomeFunc;
   vCamposFormulario += "&email="       + vEmail;
   vCamposFormulario += "&matric="      + vMatric;
   vCamposFormulario += "&nickname="    + vNickName;
   vOpcaoEDados       = "opcao=002-existe-funcionario" + vCamposFormulario;
   fcvg01_Aguarde('divAguarde');
   f002_MostrarDiv('divAguarde');
   vAux = "f002_JaEstaCadastrado_A('" +  aOperacao + "', " + aNumLinhaTable + ")";
   fCvgAjax2(vOpcaoEDados,vAux);

} // end-function f002_JaEstaCadastrado

//--------------------------------------------------------------
function f002_JaEstaCadastrado_A(aOperacao, aNumLinhaTable) {
   
   var k, vValidacao, vRegistro, vMsg, vAux, vOK, vTxt, vTotReg;
   var vIdFuncDeIncOuAlt, vIdFunc, vNomeFunc, vEmail, vMatric, vNickUsr;
   var vPodeIncluirAlterar;

   vPodeIncluirAlterar = "S";
   vIdFuncDeIncOuAlt   = document.getElementById('txtIdFunc').value;
//------
   vMsg = "";
   vValidacao = fg_PegaValorDoMeuXML("VALIDACAO", gDados);
   if (vValidacao === "true") {
      vTotReg    = fg_PegaValorDoMeuXML("TOTREG", gDados);
      vTotReg    = parseInt(vTotReg, 10);
      for (k = 1; k <= vTotReg; k++) {
         vAux      = "REG " + k;
         vRegistro = fg_PegaValorDoMeuXML(vAux, gDados);
         vIdFunc   = fg_PegaValorDoMeuXML("IDFUNC", vRegistro);
         vNomeFunc = fg_PegaValorDoMeuXML("NOMEFUNC", vRegistro);
         vMatric   = fg_PegaValorDoMeuXML("MATRFUNC", vRegistro);
         vEmail    = fg_PegaValorDoMeuXML("EMAILFUNC", vRegistro);
         vNickUsr  = fg_PegaValorDoMeuXML("NICKUSR", vRegistro);
         if (vIdFuncDeIncOuAlt !== vIdFunc) {
            vPodeIncluirAlterar = "N";
            vMsg += "<LI><img src='../pcvgimg/subitem01.gif' border=0> ";
            vMsg += vNomeFunc + "(Matr: " + vMatric + ") - ";
            vMsg += "(e-mail: " + vEmail + ") - ";
            vMsg += "(nickname: " + vNickUsr + ") ";
            vMsg += "</LI>"; 

         }
      }
      if ( (aOperacao === "INCLUSAO") && (vTotReg > 0) ) {
         vTxt   = "Funcion�rio(a)(s) abaixo j� apresentam nome e/ou matr�cula e/ou email e/ou nickname digitados";
         vMsg   = "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vTxt + "</LI>" + vMsg;
         vOK    = false;
      }
      if ( (aOperacao === "ALTERACAO") && (vPodeIncluirAlterar === "N") ) {
         vTxt   = "Funcion�rio(a)(s) abaixo j� apresentam nome e/ou matr�cula e/ou email e/ou nickname digitados";
         vMsg   = "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vTxt + "</LI>" + vMsg;
         vOK    = false;
      }

      if (vOK === false) { 
         fcvg01_MensagensCliente(vMsg,'f002_MostrarDiv', 'divMsg','f002_MostrarDiv','divTelaDados');        
      }      
      else {
         if (aOperacao === "INCLUSAO") {
            f002_IncluirFuncionario();
         } else if (aOperacao === "ALTERACAO") {
            f002_AlterarFuncionario(aNumLinhaTable);
         }
         
      }
   }                                      

} // end-function f002_JaEstaCadastrado_A


//--------------------------------------------------------------
function f002_PegarPerfilFuncionario() {
   var vPerfilUsr = "";

   if (document.getElementById('opSuperUsuario').checked === true) {
      vPerfilUsr += "/SU/";
   }
   else {
      if (document.getElementById('opFuncionario').checked === true) {
         vPerfilUsr += "/FUNCIONARIO/";
      }
      if (document.getElementById('opFuncionario_I').checked === true) {
         vPerfilUsr += "/FUNCIONARIO-I/";
      }
      if (document.getElementById('opFuncionario_A').checked === true) {
         vPerfilUsr += "/FUNCIONARIO-A/";
      }

      if (document.getElementById('opFuncionario_E').checked === true) {
         vPerfilUsr += "/FUNCIONARIO-E/";
      }
   }

   return vPerfilUsr;

} // end-function f002_PegarPerfilFuncionario

//--------------------------------------------------------------
function f002_SelectReg(aIdFunc) {
    var vPerfilUsr         = gPerfilUsr;
    var vNomeFuncLst       = document.getElementById('txtNomeFuncLST').value;
    var vDescCargoLst      = document.getElementById('txtDescCargoLST').value;
    var vOrdenacaoLst      = fg_GetRadioValueSelected('opOrdenacaoLst');

    var k, vOK, vMsg, vTxt, vAux;                
    var vOpcaoEDados, vCamposFormulario;
    
    vOK           = true;
    vNomeFuncLst  = fg_ProcessaConteudoDeTexto(vNomeFuncLst);
    vNomeFuncLst  = fg_Codifica_Pseudo_ISO8859_1(vNomeFuncLst);
    vDescCargoLst = fg_ProcessaConteudoDeTexto(vDescCargoLst);
    vDescCargoLst = fg_Codifica_Pseudo_ISO8859_1(vDescCargoLst);

 /*   k = vPerfilUsr.indexOf("/SU/");    
    if (k === -1) {
       k = vPerfilUsr.indexOf("/FUNCIONARIO-A/");            
    }
    if (k === -1) {
       k = vPerfilUsr.indexOf("/FUNCIONARIO-E/");            
    }
    
    vMsg = "";

    if ( (vNomeFunc === '') && (vNomeFuncNaoFunc === '') && (aIdFunc === -1) && (k !==  -1) ) {
       vTxt  = 'Digite as iniciais do nome desejado';
       vMsg += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vTxt + "</LI>";
       vOK = false;
    }
                                                                                 */
//---
    if (vOK === true) {
       vCamposFormulario  = "";
       vCamposFormulario += "&idfunc="       + aIdFunc;
       vCamposFormulario += "&nomefunclst="  + vNomeFuncLst;
       vCamposFormulario += "&desccargolst=" + vDescCargoLst;
       vCamposFormulario += "&ordenacao="    + vOrdenacaoLst;
       vOpcaoEDados = "opcao=004-listar-funcionario" + vCamposFormulario;
       fcvg01_Aguarde('divAguarde');
       f002_MostrarDiv('divAguarde');
       vAux = 'f002_MontarTabelaSelectReg(' + aIdFunc + ")";
       fCvgAjax2(vOpcaoEDados,vAux);
    }
    else {
      fcen01_MensagensCliente(vTxt,'divMsg','f002_MostrarDiv','f002_VoltaParaTelaDiv','divMenu');
    }

}  // end-function f002_SelectReg


//--------------------------------------------------------------
function f002_MontarTabelaSelectReg(aIdFunc) {

    var k, kPerfil, vRegistro, vLinTable;
    var vValidacao, vValue, vDiv, vTxt, vTotReg , vAux;
    var vIdFunc, vMatric, vNomeFunc, vCargo, vNomeUsr, vNickUsr;

//---> Resultado ("response") ... Tem registro para mostrar ?
    vValidacao = fg_PegaValorDoMeuXML("VALIDACAO", gDados);
//---
    vTxt  = "<p>";
    vTxt += "<center>";
    vTxt += "<table class='tipo02' id='tbSelRegFuncionario'>";
    vTxt += "<TR>";
    vTxt += "<TH align='center'>Op��o</TH>";
    vTxt += "<TH align='center'>Matr�cula</TH>";
    vTxt += "<TH align='center'>Funcion�rio</TH>";
    vTxt += "<TH align='center'>Cargo</TH>";
    vTxt += "<TH align='center'>Usu�rio</TH>";
    vTxt += "</TR>";
//---
    if (vValidacao === "true") {
       vTotReg    = fg_PegaValorDoMeuXML("TOTREG", gDados);
       vLinTable = 0;
       for (k = 1; k <= vTotReg; k++) {
          vAux = "REG " + k;
          vRegistro = fg_PegaValorDoMeuXML(vAux, gDados);
          vLinTable++;
          vTxt += "<TR>";
//------> pegar ID de pessoa do funcion�rio + Matr�cula...
          vIdFunc = fg_PegaValorDoMeuXML("IDFUNC", vRegistro);
          vMatric   = fg_PegaValorDoMeuXML("MATRFUNC", vRegistro);
          if (vMatric === "") { vMatric = '"??????"'; }
          vAux  = "<table noborder>";
          vAux += "<tr>";
          kPerfil = gPerfilUsr.indexOf("/SU/");
          if (kPerfil === -1) {
              kPerfil = gPerfilUsr.indexOf("/FUNCIONARIO-A/");
          }
        
          if ( (kPerfil !== -1) || (parseInt(vIdFunc,10) === parseInt(gIdUsr,10)) ) {
              vAux += "<td><A href='javascript: f002_RegAlterar(" + vIdFunc + "," + vLinTable + ")'>";
              vAux += "<img src='../pcvgimg/optab_alterar01.jpg' align=left border=0></A></td>";
          }
          vAux += "<td width='3%'> </td>";

          kPerfil = gPerfilUsr.indexOf("/SU/");
          if (kPerfil === -1) {
             kPerfil = gPerfilUsr.indexOf("/FUNCIONARIO-E/");
          }
          if (kPerfil !== -1) {
             vAux += "<td><A href='javascript: f002_RegExcluir(" + vIdFunc + "," + vLinTable + ")'>";
             vAux += "<img src='../pcvgimg/optab_excluir01.jpg' align=left border=0></A></td>";
          }
          vAux += "<td width='3%'> </td>";

          kPerfil = gPerfilUsr.indexOf("/SU/");
          if (kPerfil === -1) {
             kPerfil = gPerfilUsr.indexOf("/FUNCIONARIO-C/");
          }
//          if (kPerfil !== -1) {
          vAux += "<td><A href='javascript: f002_RegConsultar(" + vIdFunc + ")'>";
          vAux += "<img src='../pcvgimg/optab_consultar01.jpg' align=left border=0></A></td>";
//          }

          vAux += "</tr>";
          vAux += "</table>";
          vTxt += "<TD>" + vAux + "</TD>";
//------> pegar a matr�cula...
          vMatric = fg_PegaValorDoMeuXML("MATRFUNC", vRegistro);
          if (vMatric === "null") { vMatric = " "; }
          if (vMatric === "")     { vMatric = " "; }
    ///      vMatric = fcen01_FormataMatriculaEmbrapa(vMatric,'N');
          vTxt += "<TD align='right'> <div id='divSelMatrFunc_" + vLinTable + "'>"  + vMatric + "</div> </TD>";
//------> pegar Nome do funcion�rio...
          vNomeFunc = fg_PegaValorDoMeuXML("NOMEFUNC", vRegistro);
          if (vNomeFunc === "null") { vNomeFunc = " "; }
          if (vNomeFunc === "")     { vNomeFunc = " "; }
          vTxt += "<TD> <div id='divSelNomeFunc_" + vLinTable + "'>"  + vNomeFunc + "</div> </TD>";
//------> pegar Cargo...
          vCargo = fg_PegaValorDoMeuXML("DESCCARGO", vRegistro);
          if (vCargo === "null")  { vCargo = " "; }
          if (vCargo === " ")     { vCargo = " "; }
          vTxt += "<TD> <div id='divSelCargoFunc_" + vLinTable + "'>"  + vCargo + "</div> </TD>";
         
//------> Usuario que incluiu/alterou...
//---------> Data da cria��o...
          vAux    = "<table noborder id='tbUsr" + vLinTable + "' >";
          vAux   += "<tr>";
          vAux   += "<td>Criado em:</td>";
          vValue  = fg_PegaValorDoMeuXML("DATAINC", vRegistro);
          if (vValue === "null") {vValue = " "; }
          if (vValue === "") {vValue = " "; }
          vValue  = fg_DataAAAAMMDDparaDD_MM_AAAA(vValue);
          vAux   += "<td>" +  vValue + "</td>";
//---------> pegar o nome do usu�rio que incluiu...
          vNomeUsr = fg_PegaValorDoMeuXML("NOMEINC", vRegistro);
          if (vNomeUsr === "null") {vNomeUsr = " "; }
          if (vNomeUsr === "") {vNomeUsr = " "; }
//---------> pegar o nick do usu�rio que incluiu...
          vNickUsr = fg_PegaValorDoMeuXML("NICKINC", vRegistro);
          if (vNickUsr === "null") {vNickUsr = " "; }
          if (vNickUsr === "") {vNickUsr = " "; }
//---------> Usar Nome do usuario ou nick do usu�rio ?
          vAux   += "<td>por</td>";
          if ( (vNomeUsr !==  "")  &&  (vNomeUsr !==  " ") ) {
             vValue = vNickUsr;
          }
          else {
             vValue = vNickUsr;
          }
          vValue = vNickUsr;  // 05/08/2010 ==> Usar o NickName sempre...
          vAux   += "<td>" +  vValue + "</td>";
          vAux   += "</tr>";
//---------> Data da altera��o...
          vAux   += "<tr>";
          vAux   += "<td>Alterado em:</td>";
          vValue  = fg_PegaValorDoMeuXML("DATAALT", vRegistro);
          vValue  = fg_DataAAAAMMDDparaDD_MM_AAAA(vValue);
          if (vValue === "null") {vValue = " "; }
          if (vValue === "") {vValue = " "; }
          vAux   += "<td>" +  vValue + "</td>";
//---------> pegar o nome do usu�rio que alterou...
          vNomeUsr = fg_PegaValorDoMeuXML("NOMEALT", vRegistro);
          if (vNomeUsr === "null") {vNomeUsr = " "; }
          if (vNomeUsr === "") {vNomeUsr = " "; }
//---------> pegar o nick do usu�rio que alterou...
          vNickUsr = fg_PegaValorDoMeuXML("NICKALT", vRegistro);
          if (vNickUsr === "null") {vNickUsr = " "; }
          if (vNickUsr === "") {vNickUsr = " "; }
//---------> Usar Nome do usuario ou nick do usu�rio ?
          vAux   += "<td>por</td>";
          if ( (vNomeUsr !==  "")  &&  (vNomeUsr !==  " ") ) {
             vValue = vNomeUsr;
          }
          else {
             vValue = vNickUsr;
          }
          vValue = vNickUsr;  // 05/08/2010 ==> Usar o NickName sempre...
          vAux   += "<td>" +  vValue + "</td>";
          vAux   += "</tr>";
          vAux   += "</table>";                       
          vTxt += "<TD>" + vAux + "</TD>";
//--->
          vTxt += "</TR>";
       }
    }
    else {
       vTxt += "<TR><TD colspan=7 align='center'><h2>*** Nenhum Registro ***</h2></TD></TR>";
    }
    vTxt += "</table>";
    vTxt += "</center>";
    vTxt += "<p><p>";

    vDiv = document.getElementById('divSRtabela');
    vDiv.innerHTML = vTxt;
    f002_MostrarDiv('divSelectReg');

} // end-f002_MontarTabelaSelectReg

//--------------------------------------------------------------
function f002_RetornarMenu() {
    f002_MostrarDiv('divMenu');
}

//--------------------------------------------------------------

function f002_AjustarMatriculaFuncionario() {

 var vCampo = document.getElementById('txtMatric');
 var vMatric = "";

 if (vCampo) {

  vMatric = vCampo.value.replace(/[^0-9]/g, "");

  // Limita a 6 números
  if (vMatric.length > 6) {
   vMatric = vMatric.substring(0, 6);
  }

  vCampo.value = vMatric;

 }

}

//--------------------------------------------------------------

function f002_FormatarMatriculaFuncionario() {

 var vCampo = document.getElementById('txtMatric');
 var vMatric = "";

 if (vCampo) {

  vMatric = vCampo.value.replace(/[^0-9]/g, "");

  // Limita a 6 números
  if (vMatric.length > 6) {
   vMatric = vMatric.substring(0, 6);
  }


  while (vMatric.length < 6 && vMatric.length > 0) {
   vMatric = "0" + vMatric;
  }

  vCampo.value = vMatric;

 }

}

