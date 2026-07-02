<?php header('Content-Type: text/html; charset=ISO-8859-1',true) ?>


<?php

  class CDBmysql {
      
    private $mUrlDatabase  = "localhost:3306";
    private $mDatabase     = "dbcvg";
//    private $mUsuario      = "usr_sgpcen";
//    private $mSenha        = "sgpcen";
    private $mUsuario      = "root";
    private $mSenha        = "";
    private $mConn         = NULL;
    private $mMsgErro      = '';
  
//     private $mUrlDatabase  = "localhost";
//     private $mDatabase     = "sgpcen";
//     private $mUsuario      = "root";
//     private $mSenha        = "palha";
//     private $mConn         = NULL;
//     private $mMsgConn      = '';
    
     function fGetUrlDatabase() { return $this->mUrlDatabase; }
     function fGetDatabase()    { return $this->mDatabase; } 
     function fGetUsuario()     { return $this->mUsuario; } 
     function fGetSenha()       { return $this->mSenha; }          
 
//======================================================================//     
// Fun��o padr�o para conex�o com BD...
//======================================================================//     
     function fConexaoComBD() {
        $vOK = "S";

// 07/02/2018 ---> Verificar se tem a extens�o para acesso ao MYSQL...        
        $vDados = "";

        if (!extension_loaded('mysqli')) {
           $vOK = "N";  
           $vAux    = "Extens�o mysqli n�o carregada (verifique php.ini) ";          
           $vDados .= "[[VALIDACAO]]false[[/VALIDACAO]]"; 
           $vDados .= "[[MSGCONN]]" . $vAux . "[[/MSGCONN]]";           
        } 
        
        if (!function_exists('mysqli_init')) {
           $vOK = "N";  
           $vAux    = "Fun��o mysqli_init n�o encontrada ";          
           $vDados .= "[[VALIDACAO]]false[[/VALIDACAO]]"; 
           $vDados .= "[[MSGCONN]]" . $vAux . "[[/MSGCONN]]";
        }
         
        if ($vOK === "S") {
           $vConn = new mysqli($this->mUrlDatabase, $this->mUsuario, $this->mSenha, $this->mDatabase);          
           if ($vConn->connect_error) {
              $vOK = "N";  
              $vAux    = " N�o conseguiu conex�o com MYSQL !!! ";          
              $vDados .= "[[VALIDACAO]]false[[/VALIDACAO]]"; 
              $vDados .= "[[MSGCONN]]" . $vAux . "[[/MSGCONN]]";
            }
        }   
        
        if ($vOK === "S") {
           $this->mConn = $vConn;
           $vDB = mysqli_select_db($this->mConn, $this->mDatabase);
           if($vDB === FALSE) {
              $this->mMsgConn = "N�o conseguiu acessar o database: " . mysqli_error();
              $vOK     = "N";
              $vDados  = "[[VALIDACAO]]false[[/VALIDACAO]]"; 
              $vDados .= "[[MSGCONN]]" . $this->mMsgConn . "[[/MSGCONN]]";
           }
           else {
//====> 07/05/2014 ====>Para acentuar corretamente... Ao fazer conex�o especificar charset...               
              mysqli_query($vConn, 'SET character_set_connection=latin1');
              mysqli_query($vConn, 'SET character_set_client=latin1');
              mysqli_query($vConn, 'SET character_set_results=latin1');
              $vAux    = "OK !!! Conseguiu conex�o com o MYSQL e o database ";          
              $vDados  = "[[VALIDACAO]]true[[/VALIDACAO]]"; 
              $vDados .= "[[MSGCONN]]" . $vAux . "[[/MSGCONN]]";
              $vOK     = "S";
            }
        }   
//---
        return $vDados;
     }
  

//======================================================================//     
// Op��o - Criar ID de entidades)
//======================================================================//     
     function fCriarNovoIdEntidade($aEntidade) {
 
        $vNovoID = -1;                
        $vResultConn = $this->fConexaoComBD(); 
        $vMsgConn    = "";
        $vSql        = "";
        
        $vOK = futil01_PegaValorDoMeuXML("VALIDACAO", $vResultConn);
        if ($vOK === "true") {
           $vOK = "S"; 
        } else {
           $vOK = "N";             
        }       
        $vMsgConn = futil01_PegaValorDoMeuXML("MSGCONN", $vResultConn);
        $vMsgConn = "[[MSGCONN]]" . $vMsgConn . "[[/MSGCONN]]";

//---> Se OK = "S", ent�o formatar dados com MeuXML...
        if ($vOK === "S") {
            $vSql = " select D_ULTIMOID from CVGD000aChaveUnica where D_ENTIDADE = '" . $aEntidade . "'";
            $vResult = mysqli_query($this->mConn, $vSql);
            $vTotReg = mysqli_num_rows($vResult);            
            if ($vTotReg === 1) {
               $vRow    = mysqli_fetch_row($vResult);
               $vNovoID = $vRow[0];
               $vNovoID = $vNovoID + 1;
               $vSql = " update CVGD000aChaveUnica set D_ULTIMOID = " . $vNovoID . " where D_ENTIDADE = '" . $aEntidade . "'";
               $vResult = mysqli_query($this->mConn, $vSql);
            }
            mysqli_close($this->mConn);                
        }        
//---      
        return $vNovoID;                                                                     
     }


//======================================================================//     
// Op��o 01 de fun��o para pegar dados montando SQL...
//======================================================================//     
     function fGetDados01($aSelectAliasMeuXML, $aFrom, $aWhere, $aOrderBy) {
 
        $vDados      = "";                
        $vResultConn = $this->fConexaoComBD(); 
        $vMsgConn    = "";
        $vSql        = "";
        
        $vOK = futil01_PegaValorDoMeuXML("VALIDACAO", $vResultConn);
        if ($vOK === "true") {
           $vOK = "S"; 
        } else {
           $vOK = "N";             
        }       
        $vMsgConn = futil01_PegaValorDoMeuXML("MSGCONN", $vResultConn);
        $vMsgConn = "[[MSGCONN]]" . $vMsgConn . "[[/MSGCONN]]";        
        
//---> Se OK = "S", ent�o formatar dados com MeuXML...
        if ($vOK === "S") {
            $vDados .= "[[VALIDACAO]]true[[/VALIDACAO]]";             
            $vSql = " select ";
            $vTotCampos = count($aSelectAliasMeuXML);
            for ($k = 0; $k < $vTotCampos; $k++) {
                if ($k > 0) {
                   $vSql .= ", "; 
                }
                $kToken1 = strpos($aSelectAliasMeuXML[$k], "@");
                $kToken2 = strpos($aSelectAliasMeuXML[$k], "#");
                $vCampo  = ltrim(rtrim(substr($aSelectAliasMeuXML[$k],0,$kToken1 - 1)));
                $vAlias  = ltrim(rtrim(substr($aSelectAliasMeuXML[$k],$kToken1+1,$kToken2 - $kToken1 - 1)));
                $vSql .= $vCampo . " " . $vAlias;                 
            }            
            
            $vSql  .= " from " . $aFrom;
            if ($aWhere != "") {
               $vSql .= " where " . $aWhere;                
            }
            if ($aOrderBy != "") {
               $vSql .= " order by " . $aOrderBy;                
            }
            $vResult = mysqli_query($this->mConn, $vSql);
            $vTotReg = mysqli_num_rows($vResult);            
            $vDados .= "[[TOTREG]]" . $vTotReg . "[[/TOTREG]]";
            mysqli_close($this->mConn);                
            $k = 1;
            for ($k = 0; $k < $vTotReg; $k++) {
                $vRow    = mysqli_fetch_row($vResult);
                $vDados .= "[[REG " . strval($k + 1) . "]]";
                $vTotCampos = count($aSelectAliasMeuXML);
                for ($m = 0; $m < $vTotCampos; $m++) {
                    if ($k > 0) {
                       $vSql .= ", "; 
                    }
                    $kToken1  = strpos($aSelectAliasMeuXML[$m], "@");
                    $kToken2  = strpos($aSelectAliasMeuXML[$m], "#");
                    $vCampo   = ltrim(rtrim(substr($aSelectAliasMeuXML[$m],0,$kToken1 - 1)));
                    $vAlias   = ltrim(rtrim(substr($aSelectAliasMeuXML[$m],$kToken1+1,$kToken2 - $kToken1 - 1)));
                    $vMeuXML  = ltrim(rtrim(substr($aSelectAliasMeuXML[$m],$kToken2+1,strlen($aSelectAliasMeuXML[$m])- $kToken2 - 1)));
///                    $vValor   = mysqli_result($vResult,$k,$vAlias);
                    $vValor   = $vRow[$m];
                    $vDados  .= "[[" . $vMeuXML . "]]". $vValor . "[[/" . $vMeuXML . "]]";                
                }                            
                $vDados .= "[[/REG " . strval($k + 1) . "]]";
            }                             
        }                                
//---                                     
        return $vSql . $vDados . $vMsgConn;                                                                     
                                                                     
     } // end-function fGetDados01

//======================================================================//     
// Op��o 01 de fun��o para INCLUIR...
//======================================================================//     
     function fInsertDados01($aTabela, $aCampo, $aValor, $aCampoString) {
 
        $vDados = "";                
        $vResultConn = $this->fConexaoComBD(); 
        $vMsgConn    = "";
        $vSql        = "";
        
        $vOK = futil01_PegaValorDoMeuXML("VALIDACAO", $vResultConn);
        if ($vOK === "true") {
           $vOK = "S"; 
        } else {
           $vOK = "N";             
        }       
        $vMsgConn = futil01_PegaValorDoMeuXML("MSGCONN", $vResultConn);
        $vMsgConn = "[[MSGCONN]]" . $vMsgConn . "[[/MSGCONN]]";
        
//---> Se OK = "S", ent�o formatar dados com MeuXML...
        if ($vOK === "S") {
            $vSql = " insert into " . $aTabela . " (";
            $vTotCampos = count($aCampo);
            for ($k = 0; $k < $vTotCampos; $k++) {
                $vSql .= $aCampo[$k] . ", ";                   
            }            
            $vSql  = substr($vSql,0, strlen($vSql) - 2);
            $vSql .= ") values (";            
            for ($k = 0; $k < $vTotCampos; $k++) {
                if ($aCampoString[$k] === "S") { $vSql .= "'"; }                 
                $vSql .= $aValor[$k];
                if ($aCampoString[$k] === "S") { $vSql .= "'"; }                 
                $vSql .= ", ";                   
            }            
            $vSql  = substr($vSql,0, strlen($vSql) - 2);
            $vSql .= ") ";            
            
            
            $vResult = mysqli_query($this->mConn, $vSql);
            if ($vResult) {
               $vDados = "[[VALIDACAO]]true[[/VALIDACAO]]";                 
            }
            else {
               $this->mMsgErro = "N�o conseguiu efetuar a inclus�o: " . mysqli_error();          
               $vDados  = "[[VALIDACAO]]false[[/VALIDACAO]]"; 
               $vDados .= "[[MSGERRO]]" . $this->mMsgErro . "[[/MSGERRO]]";                
            }
            mysqli_close($this->mConn);                
        }        
//---                                                                             
        return $vDados . $vMsgConn . $vSql;                                                                            
     
     } // end-function fInsertDados01


//======================================================================//     
// Op��o 02 de fun��o para ALTERAR...
//======================================================================//     
     function fUpdateDados02($aTabela, $aCampo, $aValor, $aCampoString, $aWhere) {
 
        $vDados = "";                
        $vResultConn = $this->fConexaoComBD(); 
        $vMsgConn    = "";
        $vSql        = "";
        
        $vOK = futil01_PegaValorDoMeuXML("VALIDACAO", $vResultConn);
        if ($vOK === "true") {
           $vOK = "S"; 
        } else {
           $vOK = "N";             
        }       
        $vMsgConn = futil01_PegaValorDoMeuXML("MSGCONN", $vResultConn);
        $vMsgConn = "[[MSGCONN]]" . $vMsgConn . "[[/MSGCONN]]";
        
//---> Se OK = "S", ent�o formatar dados com MeuXML...
        if ($vOK === "S") {
            $vSql = " update " . $aTabela . " set ";
            $vTotCampos = count($aCampo);
            for ($k = 0; $k < $vTotCampos; $k++) {
                $vSql .= $aCampo[$k] . " = ";
                if ($aCampoString[$k] === "S") { $vSql .= "'"; }                 
                $vSql .= $aValor[$k];
                if ($aCampoString[$k] === "S") { $vSql .= "'"; }                 
                $vSql .= ", ";                                   
            }            
            $vSql  = substr($vSql,0, strlen($vSql) - 2);           
            if ($aWhere != "") {
               $vSql .= " where " . $aWhere;                            
            }
            
            $vResult = mysqli_query($this->mConn, $vSql);
            if ($vResult) {
               $vDados = "[[VALIDACAO]]true[[/VALIDACAO]]";                 
            }
            else {
               $this->mMsgErro = "N�o conseguiu efetuar a altera��o: " . mysqli_error($this->mConn);          
               $vDados  = "[[VALIDACAO]]false[[/VALIDACAO]]"; 
               $vDados .= "[[MSGERRO]]" . $this->mMsgErro . "[[/MSGERRO]]";                
            }
            mysqli_close($this->mConn);           
        }        
//---      
        return $vDados . $vMsgConn . $vSql;                                                                             
     }
     



  } // end-class 