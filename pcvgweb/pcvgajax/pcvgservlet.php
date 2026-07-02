<?php header('Content-Type: text/html; charset=ISO-8859-1',true) ?>

<?php require("pcvgdao001.php") ?>

<?php

//====================================//
// Servlet de Dados                   //
//====================================//
$vOpcao = $_POST['opcao'];

if     ($vOpcao == "000-usuario") {
   $vPar01 = $_POST['nickusr'];
   $vPar02 = $_POST['senha'];
   fdao000_Usuario_Existe($vPar01, $vPar02);       
}

else if ($vOpcao == "000-pegar-data-hora-do-sistema") {       
   fdao000_Pegar_Data_Hora_Do_Sistema(); 
}

else if ($vOpcao == "001-lista-escolha-cargo") {      
   $vPar01 = $_POST['idcargo'];
   $vPar02 = $_POST['cargo'];
   fdao001_Listar_Cargo($vPar01, $vPar02);       

}

else if ($vOpcao == "002-existe-funcionario") {
   $vPar01 = $_POST['nomefunc'];
   $vPar02 = $_POST['email'];
   $vPar03 = $_POST['matric'];   
   $vPar04 = $_POST['nickname'];   
   fdao002_Funcionario_Existe($vPar01, $vPar02, $vPar03, $vPar04);       
}

else if ($vOpcao == "003-efetivar-inclusao-funcionario") {
   $vPar01 = $_POST['nomefunc'];
   $vPar02 = $_POST['email'];
   $vPar03 = $_POST['obs'];
   $vPar04 = $_POST['matric'];   
   $vPar05 = $_POST['idcargo'];   
   $vPar06 = $_POST['nickname'];   
   $vPar07 = $_POST['senha'];   
   $vPar08 = $_POST['perfilusr'];   
   $vPar09 = $_POST['idusrinc'];   
   $vPar10 = $_POST['datainc'];   
   fdao003_incluir_funcionario($vPar01, $vPar02, $vPar03, $vPar04, $vPar05,
                               $vPar06, $vPar07, $vPar08, $vPar09, $vPar10);      
}

else if ($vOpcao == "004-listar-funcionario") {
   $vPar01 = $_POST['idfunc'];
   $vPar02 = $_POST['nomefunclst'];
   $vPar03 = $_POST['desccargolst'];
   $vPar04 = $_POST['ordenacao'];
   fdao004_listar_funcionario($vPar01, $vPar02, $vPar03, $vPar04);       
}

else if ($vOpcao == "005-efetivar-alteracao-funcionario") {
   $vPar01 = $_POST['idfunc'];
   $vPar02 = $_POST['nomefunc'];
   $vPar03 = $_POST['email'];
   $vPar04 = $_POST['obs'];
   $vPar05 = $_POST['matric'];   
   $vPar06 = $_POST['idcargo'];   
   $vPar07 = $_POST['nickname'];   
   $vPar08 = $_POST['senha'];   
   $vPar09 = $_POST['perfilusr'];   
   $vPar10 = $_POST['idusralt'];   
   $vPar11 = $_POST['dataalt'];   
   fdao005_alterar_funcionario($vPar01, $vPar02, $vPar03, $vPar04, $vPar05,
                               $vPar06, $vPar07, $vPar08, $vPar09, $vPar10, $vPar11);      
}

?>
