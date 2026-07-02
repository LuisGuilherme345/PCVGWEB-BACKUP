//********************************************************************************
// Botoes - Cargo do funcionario
//********************************************************************************

//--------------------------------------------------------------
function f000b_ZerarCargo() {
   document.getElementById('txtIdCargo').value     = -1;
   document.getElementById('txtCargo').value       = "";
}

//--------------------------------------------------------------
function f000b_BotaoCargo() {
    var vTxt;
    var vMsg;
    var vCargo  = document.getElementById('txtCargo').value;
    var vOK = true;

//    vTxt = "";
//    if (vCargo === '') {
//       vOK = false;
//       vMsg    = "Digite as letras iniciais do cargo e depois clique no botão para escolhê-lo";
//       vTxt += "<LI><img src='../pcvgimg/subitem01.gif' border=0> " + vMsg + "</LI>";
//    }
//---
    if (vOK === true) {
//---> Montar e mostrar a tela de procura...
      vTxt = f000b_janListaEscolhaCargo('f000b_BotaoCargo_A()',
                                       'f002_MostrarDiv',
                                       'divAguarde',
                                       'txtCargo',
                                       'f000b_CancelarEscolhaDeCargo',
                                       'f000b_EscolherCargo');      
    }
    else {
      fcen01_MensagensCliente(vTxt,'divMsg','f002_MostrarDiv','f000b_VoltaParaTelaDiv','divTelaDados');
    }
    
}
//--------------------------------------------------------------
function f000b_BotaoCargo_A() {
   
    var vDiv , vTxt;

//---> Montar e mostrar a tela de procura...
    vTxt = gTexto;
    if (vTxt.length > 0) {
       vDiv   = document.getElementById('divListaEntidade');
       vDiv.innerHTML = vTxt;
       f002_MostrarDiv('divListaEntidade');

    }
}

//--------------------------------------------------------------
function f000b_CancelarEscolhaDeCargo() {
    f002_MostrarDiv('divTelaDados');
}

//--------------------------------------------------------------
function f000b_EscolherCargo(aCargo, aIdCargo) {
    document.getElementById('txtIdCargo').value  = aIdCargo;
    document.getElementById('txtCargo').value    = aCargo;
    f002_MostrarDiv('divTelaDados');
}

//--------------------------------------------------------------
function f000b_janListaEscolhaCargo(aFuncaoAposGetDados,
                                   aFuncaoDiv,
                                   aDiv,
                                   aCargo,
                                   aFuncCancela,
                                   aFuncEscolhe) {
   var vAux;
   var vOpcaoEDados      = "";
   var vCamposFormulario = "";
   var vCargo            = fg_ProcessaCampoDeTexto(aCargo);

//---> 04/06/2026 - buscar cargo implica em pegar toda a tabela de cargos...
//     ... então vou 'limpar' vCargo para a rotina não fazer where DDESCCRGO no SQL...

   vCargo = "";
//---> Servlet Ajax... ("request")... pegar a entidade
   fcvg01_Aguarde(aDiv);
   vAux = aFuncaoDiv + "('" + aDiv + "')";
   eval(vAux); // Mostar div de aguarde...
   vCamposFormulario  = "";
   vCamposFormulario += "&idcargo="       + "-1";
   vCamposFormulario += "&cargo="         + vCargo;
   vOpcaoEDados = "opcao=001-lista-escolha-cargo"  + vCamposFormulario;
   vAux  = "f000b_janListaEscolhaCargo_A(";
   vAux += "'" + aFuncaoAposGetDados  + "',";
   vAux += "'" + aFuncCancela         + "',";
   vAux += "'" + aFuncEscolhe         + "')";
   fCvgAjax2(vOpcaoEDados,vAux);

}

//--------------------------------------------------------------
function f000b_janListaEscolhaCargo_A(aFuncaoAposGetDados,
                                     aFuncCancela,
                                     aFuncEscolhe) {

   var vDados            = gDados;
   var vAux              = "";
   var vValidacao        = "";
   var vTxt              = "";
   var vIdCargo          = "";
   var vCargo            = "";
   var vTotReg           = -1;
   var k                 = -1;
   var vRegistro         = "";
   
//---> Resultado ("response") ... Tem registro para mostrar ?
   vValidacao = fg_PegaValorDoMeuXML("VALIDACAO", vDados);
//---
   vTxt  = "<Table noborder align='center'>";
   vTxt += "<TR>";
   vTxt += "<TD align='center'><A href=\"javascript: " + aFuncCancela + "()\">";
   vTxt += "   <img src='../pcvgimg/cancelar5.bmp' align=left border=0></A>";
   vTxt += "</TD>";
   vTxt += "</TR>";
   vTxt += "</Table>";
   vTxt += "<HR>";
   vTxt += "<p>";
   vTxt += "<center>";
   vTxt += "<table class='tipo02'>";
   vTxt += "<TR>";
   vTxt += "<TH align='center'>Cargo</TH>";
   vTxt += "</TR>";
//---
    if (vValidacao === "true") {
       vTotReg    = fg_PegaValorDoMeuXML("TOTREG", vDados);
       for (k = 1; k <= vTotReg; k++) {
          vAux = "REG " + k;
          vRegistro = fg_PegaValorDoMeuXML(vAux, vDados);
          vTxt += "<TR>";
//------> pegar dados...
          vIdCargo       = fg_PegaValorDoMeuXML("IDCARGO", vRegistro);
          vCargo         = fg_PegaValorDoMeuXML("DESCCARGO", vRegistro);          
//------> Montar linha detalhe da tabela...
          vAux    = "<A href=\"javascript: " + aFuncEscolhe + "(";
          vAux   += "'" + vCargo + "'" + ",";
          vAux   += vIdCargo + ")\">" + vCargo + "</A></TD>";
          vTxt += "<TD>" + vAux + "</TD>";
//--->
          vTxt += "</TR>";
       }
    }
    else {
       vTxt += "<TR><TD colspan=1 align='center'><h2>*** Nenhum Registro ***</h2></TD></TR>";
    }
    vTxt += "</table>";
    vTxt += "</center>";
    vTxt += "<p><p>";

//---> Texto montado é armazenado na variável global...
    gTexto = vTxt;
    eval(aFuncaoAposGetDados);

}