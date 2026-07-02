<?php header('Content-Type: text/html; charset=ISO-8859-1',true) ?>

<?php require("../pcvgutil/php_util01.php") ?>
<?php require("../pcvgdb/pcvgdb_mysql.php") ?>

<?php

//=================================================================================//
// DAO001 - Rotinas de acesso a dados                                              //
//=================================================================================//

//---------------------------------------------------------------------------------//
//====> fdao000 (pegar Data/Hora do Sistema)                                       //
//---------------------------------------------------------------------------------//
function fdao000_Pegar_Data_Hora_Do_Sistema() {
    $vDataRelat  = date("d/m/Y");
    $vHoraRelat  = date("H:i");
//---
    $vDados  = "";
    $vDados .= "[[DATASISTEMA]]" . $vDataRelat . "[[/DATASISTEMA]]";
    $vDados .= "[[HORASISTEMA]]" . $vHoraRelat . "[[/HORASISTEMA]]";
    
   echo $vDados;
   
}

//---------------------------------------------------------------------------------//
//====> fdao000                                                                    //
//---------------------------------------------------------------------------------//
function fdao000_Criar_IdEntidade($aEntidade) {
   $vNovoID   = -1;
   $vObjConn  = new CDBmysql();

   $vNovoID = $vObjConn->fCriarNovoIdEntidade($aEntidade);  
   
   return $vNovoID; 
   
}


//---------------------------------------------------------------------------------//
//====> fdao000 (acesso ao banco usado no sistema)                                 //
//---------------------------------------------------------------------------------//
function fdao000_Usuario_Existe($aNickUsr, $aSenha) {
   $vDados    = "";
   $vObjConn  = new CDBmysql();

//---> Parâmetros para o SQL...
//===> Formato:  Campo de select  @  alias do campo de select  #  Meu XML   
   $i = -1;
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_IDFUNC     @ vIDFUNC      # IDFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_MATRFUNC   @ vMATRFUNC    # MATRFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_NOMEFUNC   @ vNOMEFUNC    # NOMEFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_EMAILFUNC  @ vEMAILFUNC   # EMAILFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_IDCARGO    @ vIDCARGO     # IDCARGO"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T002.D_DESCCARGO  @ vDESCCARGO   # DESCCARGO"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_TIPOUSR    @ vTIPOUSR     # TIPOUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_PERFILUSR  @ vPERFILUSR   # PERFILUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_NICKUSR    @ vNICKUSR     # NICKUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_SENHAUSR   @ vSENHAUSR    # SENHAUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_OBSUSR     @ vOBSUSR      # OBSUSR"; 
   $vFrom      = " CVGD001Funcionario T001";
   $vFrom     .= " left join CVGD002Cargo T002     on T002.D_IDCARGO = T001.D_IDCARGO ";
   $vWhere     = " upper(D_NICKUSR) = upper('" . $aNickUsr . "') ";
   $vOrderBy   = "";
   $vSQL       = ""; 
//---> Função DAO para acessar o BD...   
   $vDados = $vObjConn->fGetDados01($vSelectAliasMeuXML, $vFrom, $vWhere, $vOrderBy);  

   
//---> Devolver dados com "formato" MeuXML... 
   echo $vDados;
}

//---------------------------------------------------------------------------------//
//====> fdao001_Listar_Cargo                                                       //
//------------fdao001_Listar-------------------------------------------------------//
function fdao001_Listar_Cargo($aIdCargo, $aCargo) {
   $vDados    = "";
   $vObjConn  = new CDBmysql();
//---
//---> Parâmetros para o SQL...
//===> Formato:  Campo de select  @  alias do campo de select  #  Meu XML   
   $i = -1;
   $i++; $vSelectAliasMeuXML[$i]  = "T002.D_IDCARGO     @ vIDCARGO      # IDCARGO       "; 
   $i++; $vSelectAliasMeuXML[$i]  = "T002.D_DESCCARGO   @ vDESCCARGO    # DESCCARGO     "; 
   $vFrom      = " CVGD002Cargo T002";
   $vWhere     = "";
   
   if ($aIdCargo !== "-1") {
      if ($vWhere !== "") { $vWhere .= " and "; }   
      $vWhere .= " T002.D_IDCARGO = " . $aIdCargo;
   }       
   
   if ($aCargo !== "") {
      if ($vWhere !== "") { $vWhere .= " and "; }   
      $vWhere .= " upper(T002.D_DESCCARGO) like upper('" . $aCargo . "%')";
   }       

   $vOrderBy   = " T002.D_DESCCARGO";
   $vSQL       = ""; 
//---> Função DAO para acessar o BD...   
   $vDados = $vObjConn->fGetDados01($vSelectAliasMeuXML, $vFrom, $vWhere, $vOrderBy);  
//---> Devolver dados com "formato" MeuXML... 
   echo $vDados;
}

//---------------------------------------------------------------------------------//
//====> fdao002_Funcionario_Existe                                                 //
//---------------------------------------------------------------------------------//
function fdao002_Funcionario_Existe($aNomeFunc, $aEmail, $aMatric, $aNickUsr) {
   $vDados    = "";
   $vObjConn  = new CDBmysql();

   $vNomeFunc    = futil01_Decodifica_Para_ISO8859_1($aNomeFunc);
   $vEmail       = futil01_Decodifica_Para_ISO8859_1($aEmail);
   $vMatric      = futil01_Decodifica_Para_ISO8859_1($aMatric);
   $vNickUsr     = futil01_Decodifica_Para_ISO8859_1($aNickUsr);


//---> Parâmetros para o SQL...
//===> Formato:  Campo de select  @  alias do campo de select  #  Meu XML   
   $i = -1;
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_IDFUNC     @ vIDFUNC      # IDFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_NOMEFUNC   @ vNOMEFUNC    # NOMEFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_EMAILFUNC  @ vEMAILFUNC   # EMAILFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_MATRFUNC   @ vMATRFUNC    # MATRFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_NICKUSR    @ vNICKUSR     # NICKUSR"; 
   $vFrom      = " CVGD001Funcionario T001";

   $vWhere = "";

   if ($vNomeFunc !== "") {
      if ($vWhere !== "") { $vWhere .= " or "; }   
      $vWhere .= " upper(T001.D_NOMEFUNC) like upper('" . $vNomeFunc . "%')";
   }       

   if ($vEmail !== "") {
      if ($vWhere !== "") { $vWhere .= " or "; }   
      $vWhere .= " upper(T001.D_EMAILFUNC) like upper('" . $vEmail . "%')";
   }       

   if ($vMatric !== "") {
      if ($vWhere !== "") { $vWhere .= " or "; }   
      $vWhere .= " T001.D_MATRFUNC = " . $vMatric . " ";
   }       

   if ($vNickUsr !== "") {
      if ($vWhere !== "") { $vWhere .= " or "; }   
      $vWhere .= " upper(T001.D_NICKUSR) like upper('" . $vNickUsr . "%')";
   }       

   $vOrderBy   = "";
   $vSQL       = ""; 
//---> Função DAO para acessar o BD...   
   $vDados = $vObjConn->fGetDados01($vSelectAliasMeuXML, $vFrom, $vWhere, $vOrderBy);  

   
//---> Devolver dados com "formato" MeuXML... 
   echo $vDados;

} // end-function fdao002_Funcionario_Existe

//---------------------------------------------------------------------------------//
//====> fdao003_incluir_funcionario                                                //
//---------------------------------------------------------------------------------//
function fdao003_incluir_funcionario($aNomeFunc, $aEmail, $aObs,       $aMatric,   $aIdCargo,
                                     $aNickName, $aSenha, $aPerfilUsr, $aIdUsrInc, $aDataInc) {

//---
   $vNomeFunc  = futil01_Decodifica_Para_ISO8859_1($aNomeFunc);
   $vEmail     = futil01_Decodifica_Para_ISO8859_1($aEmail);
   $vObs       = futil01_Decodifica_Para_ISO8859_1($aObs);
   $vNickName  = futil01_Decodifica_Para_ISO8859_1($aNickName);
   $vSenha     = futil01_Decodifica_Para_ISO8859_1($aSenha);
   
   $vDados     = "";
   $vObjConn   = new CDBmysql();
   
   $vIdFunc  = fdao000_Criar_IdEntidade("FUNCIONARIO");
//---   
   $vTabela = "CVGD001Funcionario";  
   $i = -1; 
   $i++;  $vCampo[$i]  = "D_IDFUNC";      $vValor[$i]  = $vIdFunc;     $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_MATRFUNC";    $vValor[$i]  = $aMatric;     $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_NOMEFUNC";    $vValor[$i]  = $vNomeFunc;   $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_EMAILFUNC";   $vValor[$i]  = $vEmail;      $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_IDCARGO";     $vValor[$i]  = $aIdCargo;    $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_TIPOUSR";     $vValor[$i]  = "??";         $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_PERFILUSR";   $vValor[$i]  = $aPerfilUsr;  $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_NICKUSR";     $vValor[$i]  = $vNickName;   $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_SENHAUSR";    $vValor[$i]  = $vSenha;      $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_OBSUSR";      $vValor[$i]  = $vObs;        $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_IDUSRINC";    $vValor[$i]  = $aIdUsrInc;   $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_DATAINC";     $vValor[$i]  = $aDataInc;    $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_IDUSRALT";    $vValor[$i]  = -1;           $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_DATAALT";     $vValor[$i]  = "";           $vCampoString[$i]  = "S";
      $vDados = $vObjConn->fInsertDados01($vTabela, $vCampo, $vValor, $vCampoString);   
   
 
//---> Devolver dados com "formato" MeuXML... 
   echo $vDados;              
   
} // end-function fdao003_incluir_funcionario

//---------------------------------------------------------------------------------//
//====> fdao004_listar_funcionario                                                 //
//---------------------------------------------------------------------------------//
function fdao004_listar_funcionario($aIdFunc, $aNomeFuncLst, $aDescCargoLst, $aOrdenacao) {
   $vDados    = "";
   $vObjConn  = new CDBmysql();

   $vNomeFuncLst    = futil01_Decodifica_Para_ISO8859_1($aNomeFuncLst);
   $vDescCargoLst   = futil01_Decodifica_Para_ISO8859_1($aDescCargoLst);


//---> Parâmetros para o SQL...
//===> Formato:  Campo de select  @  alias do campo de select  #  Meu XML   

   $i = -1;
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_IDFUNC     @ vIDFUNC      # IDFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_MATRFUNC   @ vMATRFUNC    # MATRFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_NOMEFUNC   @ vNOMEFUNC    # NOMEFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_EMAILFUNC  @ vEMAILFUNC   # EMAILFUNC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_IDCARGO    @ vIDCARGO     # IDCARGO"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T002.D_DESCCARGO  @ vDESCCARGO   # DESCCARGO"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_TIPOUSR    @ vTIPOUSR     # TIPOUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_PERFILUSR  @ vPERFILUSR   # PERFILUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_NICKUSR    @ vNICKUSR     # NICKUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_SENHAUSR   @ vSENHAUSR    # SENHAUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_OBSUSR     @ vOBSUSR      # OBSUSR"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001a.D_NOMEFUNC  @ vNOMEINC     # NOMEINC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001a.D_NICKUSR   @ vNICKINC     # NICKINC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_DATAINC    @ vDATAINC     # DATAINC"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001b.D_NOMEFUNC  @ vNOMEALT     # NOMEALT"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001b.D_NICKUSR   @ vNICKALT     # NICKALT"; 
   $i++; $vSelectAliasMeuXML[$i]  = "T001.D_DATAALT    @ vDATAALT     # DATAALT"; 
   $vFrom      = " CVGD001Funcionario T001";
   $vFrom     .= " left join CVGD002Cargo T002        on T002.D_IDCARGO = T001.D_IDCARGO ";
   $vFrom     .= " left join CVGD001Funcionario T001a on T001a.D_IDFUNC = T001.D_IDUSRINC ";
   $vFrom     .= " left join CVGD001Funcionario T001b on T001b.D_IDFUNC = T001.D_IDUSRALT ";

   $vWhere = "";

   if ($vNomeFuncLst !== "") {
      if ($vWhere !== "") { $vWhere .= " and "; }   
      $vWhere .= " upper(T001.D_NOMEFUNC) like upper('" . $vNomeFuncLst . "%')";
   }       

   if ($vDescCargoLst !== "") {
      if ($vWhere !== "") { $vWhere .= " and "; }   
      $vWhere .= " upper(T002.D_DESCCARGO) like upper('" . $vDescCargoLst . "%')";
   }       

   if ($aIdFunc !== "-1") {
      if ($vWhere !== "") { $vWhere .= " and "; }   
      $vWhere .= " T001.D_IDFUNC = " . $aIdFunc;
   }       

   $vOrderBy   = "";
   if ($aOrdenacao === 'FUNC') {
      $vOrderBy = "T001.D_NOMEFUNC";
   } else if ($aOrdenacao === 'CARGO_FUNC') {
      $vOrderBy = "T002.D_DESCCARGO , T001.D_NOMEFUNC";
   }

   $vSQL       = ""; 
//---> Função DAO para acessar o BD...   
   $vDados = $vObjConn->fGetDados01($vSelectAliasMeuXML, $vFrom, $vWhere, $vOrderBy);  

   
//---> Devolver dados com "formato" MeuXML... 
   echo $vDados;

} // end-function fdao004_listar_funcionario


//---------------------------------------------------------------------------------//
//====> fdao005_alterar_funcionario                                                //
//---------------------------------------------------------------------------------//
function fdao005_alterar_funcionario($aIdFunc,   $aNomeFunc, $aEmail,     $aObs,      $aMatric,   $aIdCargo,
                                     $aNickName, $aSenha,    $aPerfilUsr, $aIdUsrAlt, $aDataAlt) {
   
//---
   $vNomeFunc  = futil01_Decodifica_Para_ISO8859_1($aNomeFunc);
   $vEmail     = futil01_Decodifica_Para_ISO8859_1($aEmail);
   $vObs       = futil01_Decodifica_Para_ISO8859_1($aObs);
   $vNickName  = futil01_Decodifica_Para_ISO8859_1($aNickName);
   $vSenha     = futil01_Decodifica_Para_ISO8859_1($aSenha);
   
   $vDados     = "";
   $vObjConn   = new CDBmysql();
   
//---   
   $vTabela = "CVGD001Funcionario";  
   $i = -1; 
   $i++;  $vCampo[$i]  = "D_MATRFUNC";    $vValor[$i]  = $aMatric;     $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_NOMEFUNC";    $vValor[$i]  = $vNomeFunc;   $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_EMAILFUNC";   $vValor[$i]  = $vEmail;      $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_IDCARGO";     $vValor[$i]  = $aIdCargo;    $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_TIPOUSR";     $vValor[$i]  = "??";         $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_PERFILUSR";   $vValor[$i]  = $aPerfilUsr;  $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_NICKUSR";     $vValor[$i]  = $vNickName;   $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_SENHAUSR";    $vValor[$i]  = $vSenha;      $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_OBSUSR";      $vValor[$i]  = $vObs;        $vCampoString[$i]  = "S";
   $i++;  $vCampo[$i]  = "D_IDUSRALT";    $vValor[$i]  = $aIdUsrAlt;   $vCampoString[$i]  = "N";
   $i++;  $vCampo[$i]  = "D_DATAALT";     $vValor[$i]  = $aDataAlt;    $vCampoString[$i]  = "S";

   $vWhere = " D_IDFUNC = " . $aIdFunc;


   $vDados = $vObjConn->fUpdateDados02($vTabela, $vCampo, $vValor, $vCampoString, $vWhere);   
   
 
//---> Devolver dados com "formato" MeuXML... 
   echo $vDados;              
   
} // end-function fdao005_alterar_funcionario

