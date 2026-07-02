//--------------------------------------------------------------------------------
function fg_PegaValorDoMeuXML(aTagXML, aTextoDeBusca) {
    var vMarcaIniTag    = "[[";
    var vMarcaFimTag    = "]]";
    var vTagIni         = "";
    var vTagFim         = "";
    var k1              = -1;
    var k2              = -1;
    var vConteudo       = "";

//---> Monta o marcador Tag...
    vTagIni = vMarcaIniTag       + aTagXML + vMarcaFimTag;
    vTagFim = vMarcaIniTag + "/" + aTagXML + vMarcaFimTag;
//---> Procurar os Tags inicio e fim no Texto de busca...
    k1 = aTextoDeBusca.indexOf(vTagIni);
    k2 = aTextoDeBusca.indexOf(vTagFim);
    if ((k1 >= 0) && (k2 >= 0)) {
       k1 += vTagIni.length;
       vConteudo = aTextoDeBusca.substring(k1,k2);
    }
    else {
       vConteudo = ""; // não achou o par de tags...
    }
//---
    return  vConteudo;
}

//--------------------------------------------------------------------------------
function fg_TemAspasSimplesOuDupla( aTexto ) {
    var vCharAtu       = "";
    var vTemAspas      = "N";
    var k = -1;
    k = 0;
    while (k < (aTexto.length)) {
        vCharAtu = aTexto.charAt(k);
        if ( (vCharAtu !== "'") && (vCharAtu !== '"') ) {
        }
        else {
           vTemAspas = "S";
           k         = aTexto.length + 1; // estourar o loop
        }
        k++;
    }
//---
    return  vTemAspas;

}

//--------------------------------------------------------------
function fg_ProcessaCampoDeTexto(aCampoTexto) {
   var vTexto = document.getElementById(aCampoTexto).value;

   vTexto = fg_TrimLeft(vTexto);
   vTexto = fg_TrimRight(vTexto);
   vTexto = fg_EspacoUmEntrePalavras(vTexto);
   vTexto = fg_ProcessaAspaSimples(vTexto);
   vTexto = fg_ConverteParaCodigoAsc(vTexto);

   return vTexto;
}

//--------------------------------------------------------------
function fg_ProcessaConteudoDeTexto(aConteudoTexto) {
   var vTexto = aConteudoTexto;

   vTexto = fg_EspacoUmEntrePalavras(vTexto);
   vTexto = fg_ProcessaAspaSimples(vTexto);
   vTexto = fg_ConverteParaCodigoAsc(vTexto);

   return vTexto;
}

//--------------------------------------------------------------------------------
function fg_EspacoUmEntrePalavras( aTexto ) {
    var vTexto         = "";
    var vCharAtu       = "";
    var vCharAnt       = "";
    var vTextoEspacoUm = "";
    var k = -1;
    vTexto = fg_TrimLeft(aTexto);
    vTexto = fg_TrimRight(vTexto);
    k = 0;
    while (k < (vTexto.length)) {
        vCharAtu = vTexto.charAt(k);
        if ( (vCharAtu !== " ") || (vCharAnt !== " ") ) {
           vTextoEspacoUm += vCharAtu;
        }
        vCharAnt = vCharAtu;
        k++;
    }
//---
    return  vTextoEspacoUm;
}

//--------------------------------------------------------------------------------
function fg_ProcessaAspaSimples( aTexto ) {
    var vTexto         =  "";
    var vCharAtu       = "";
    var k;
    k = 0;
    while (k < (aTexto.length)) {
        vCharAtu = aTexto.charAt(k);
        if (vCharAtu !== "'") {
           vTexto += vCharAtu;
        }
        else {
           vTexto += "`";
        }
        k++;
    }
//---
    return  vTexto;
}

//--------------------------------------------------------------------------------
function fg_TrimLeft( str ) {
   var resultStr = "";
   var i = len = 0;
// Return immediately if an invalid value was passed in
   if (str+"" === "undefined" || str === null)
      return null;
// Make sure the argument is a string
   str += "";
   if (str.length === 0)
      resultStr = "";
   else {
// Loop through string starting at the beginning as long as there
// are spaces.
// len = str.length - 1;
      len = str.length;
      while ((i <= len) && (str.charAt(i) === " "))
          i++;
// When the loop is done, we're sitting at the first non-space char,
// so return that char plus the remaining chars of the string.
      resultStr = str.substring(i, len);
   }
   return resultStr;
}

//--------------------------------------------------------------------------------
function fg_TrimRight( str ) {
   var resultStr = "";
   var i = 0;
// Return immediately if an invalid value was passed in
   if (str+"" === "undefined" || str === null)
      return null;
// Make sure the argument is a string
   str += "";
   if (str.length === 0)
      resultStr = "";
   else {
// Loop through string starting at the end as long as there
// are spaces.
      i = str.length - 1;
      while ((i >= 0) && (str.charAt(i) === " "))
          i--;
// When the loop is done, we're sitting at the last non-space char,
// so return that char plus all previous chars of the string.
      resultStr = str.substring(0, i + 1);
   }
   return resultStr;
}

//--------------------------------------------------------------------------------
function fg_ConverteParaCodigoAsc( aTexto ) {
    var vTexto         =  "";
    var vCharAtu       = "";
    var k = -1;
    k = 0;
    while (k < (aTexto.length)) {
        vCharAtu = aTexto.charAt(k);
//---
        if (vCharAtu.charCodeAt(0) === 8220) {
           vCharAtu = "\"";   // Trocar abre aspas maluco do Word pelas aspas normais...
        }        
        if (vCharAtu.charCodeAt(0) === 8221) {
           vCharAtu = "\"";   // Trocar fecha aspas maluco do Word pelas aspas normais...
        }        
//---        
        if (vCharAtu === "%") {
           vTexto += "[[asc(37)]]";
        }
        else if (vCharAtu === "&") {
           vTexto += "[[asc(38)]]";
        }
        else if (vCharAtu === "+") {
           vTexto += "[[asc(43)]]";
        }
        else {
           vTexto += vCharAtu;
        }
        k++;
    }
//---
    return  vTexto;
}

//--------------------------------------------------------------------------------
function fg_CodAscParaCaracter( aTexto ) {


    var vTexto     = aTexto;
    var vCodAsc  = new Array();
    var vCharAsc = new Array();
    var i, k;
    var vAsc;
//---
    vCodAsc[0] = 37; vCharAsc[0] = "%";
    vCodAsc[1] = 38; vCharAsc[1] = "&";
    vCodAsc[2] = 43; vCharAsc[2] = "+";
//---
    for (k = 0; k < 3; k++) {
        vAsc = "[[asc(" + vCodAsc[k] + ")]]";
        i = vTexto.indexOf(vAsc);
        while (i >= 0) {
            vTexto = vTexto.substring(0, i) + vCharAsc[k] + vTexto.substring(i+vAsc.length, vTexto.length);
            i = vTexto.indexOf(vAsc);
        }
    }
//---
    return vTexto;
}

//--------------------------------------------------------------------------------
function fg_NomeLetraIniMaiDemaisLetrasMin( aTexto ) {
    var k, vTexto, vCharAtu, vComecou, vNomeOutput;

    vTexto = fg_TrimLeft(aTexto);
    vTexto = fg_TrimRight(vTexto);
    vTexto = fg_EspacoUmEntrePalavras(vTexto);   

//---> deixar inicial em maiusculo e demais em minusculo...    
    vNomeOutput = "";
    if (vTexto.length > 0) {
       vComecou = "S";
       k = 0;
       while (k < (vTexto.length)) {
           vCharAtu = vTexto.charAt(k);
           if ( (vCharAtu !== " ") && (vComecou === "S") ) {
              vNomeOutput += vCharAtu.toUpperCase();
              vComecou     = "N";
           } else if ( (vCharAtu !== " ") && (vComecou === "N") ) {
              vNomeOutput += vCharAtu.toLowerCase();
           } else if ( (vCharAtu === " ") && (vComecou === "N") ) {
              vNomeOutput += " ";
              vComecou     = "S";
           }       
           k++;
       } // end-while

//--> preposições de nomoe ficam em minusculo...
       vNomeOutput = vNomeOutput.replace(" E ", " e ");
       vNomeOutput = vNomeOutput.replace(" Y ", " y ");
       vNomeOutput = vNomeOutput.replace(" Da ", " da ");
       vNomeOutput = vNomeOutput.replace(" De ", " de ");
       vNomeOutput = vNomeOutput.replace(" Do ", " do ");
       vNomeOutput = vNomeOutput.replace(" Das ", " das ");
       vNomeOutput = vNomeOutput.replace(" Dos ", " dos ");

    } // end-if (vTexto.length > 0)

//---
    return  vNomeOutput;

} // end-function fg_NomeLetraIniMaiDemaisLetrasMin

//--------------------------------------------------------------------------------
function fg_Codifica_Pseudo_ISO8859_1( aTexto ) {
    
// Characters to pay special attention to are:
//          ~  !  @  #  $  &  *  (  )  =  :  /  \  ,  ;  ?  +  '      
// Abaixo considere também outras codificações para driblar o objeto XMLHttpRequest...

    var vTexto    =  "";
    var vCharAtu  = "";
    var k         = -1;
    k = 0;
    while (k < (aTexto.length)) {
        vCharAtu = aTexto.charAt(k);
        if      (vCharAtu === "!")  { vTexto += "[[asc(33)]]"; }
        else if (vCharAtu === "\"") { vTexto += "[[asc(34)]]"; }
        else if (vCharAtu === "#")  { vTexto += "[[asc(35)]]"; }
        else if (vCharAtu === "$")  { vTexto += "[[asc(36)]]"; }
        else if (vCharAtu === "%")  { vTexto += "[[asc(37)]]"; }
        else if (vCharAtu === "&")  { vTexto += "[[asc(38)]]"; }
        else if (vCharAtu === "'")  { vTexto += "[[asc(39)]]"; }
        else if (vCharAtu === "+")  { vTexto += "[[asc(43)]]"; }
        else if (vCharAtu === "@")  { vTexto += "[[asc(64)]]"; }
        else if (vCharAtu === "~")  { vTexto += "[[asc(126)]]"; }
        else if (vCharAtu === "Ç")  { vTexto += "[[asc(128)]]"; }
        else if (vCharAtu === "ç")  { vTexto += "[[asc(135)]]"; }
        else if (vCharAtu === "À")  { vTexto += "[[asc(192)]]"; }
        else if (vCharAtu === "Á")  { vTexto += "[[asc(193)]]"; }
        else if (vCharAtu === "Â")  { vTexto += "[[asc(194)]]"; }
        else if (vCharAtu === "Ã")  { vTexto += "[[asc(195)]]"; }
        else if (vCharAtu === "Ä")  { vTexto += "[[asc(196)]]"; }
        else if (vCharAtu === "È")  { vTexto += "[[asc(200)]]"; }
        else if (vCharAtu === "É")  { vTexto += "[[asc(201)]]"; }
        else if (vCharAtu === "Ê")  { vTexto += "[[asc(202)]]"; }
        else if (vCharAtu === "Ë")  { vTexto += "[[asc(203)]]"; }
        else if (vCharAtu === "Ì")  { vTexto += "[[asc(204)]]"; }
        else if (vCharAtu === "Í")  { vTexto += "[[asc(205)]]"; }
        else if (vCharAtu === "Î")  { vTexto += "[[asc(206)]]"; }
        else if (vCharAtu === "Ï")  { vTexto += "[[asc(207)]]"; }
        else if (vCharAtu === "Ò")  { vTexto += "[[asc(210)]]"; }
        else if (vCharAtu === "Ó")  { vTexto += "[[asc(211)]]"; }
        else if (vCharAtu === "Ô")  { vTexto += "[[asc(212)]]"; }
        else if (vCharAtu === "Õ")  { vTexto += "[[asc(213)]]"; }
        else if (vCharAtu === "Ö")  { vTexto += "[[asc(214)]]"; }
        else if (vCharAtu === "Ù")  { vTexto += "[[asc(217)]]"; }
        else if (vCharAtu === "Ú")  { vTexto += "[[asc(218)]]"; }
        else if (vCharAtu === "Û")  { vTexto += "[[asc(219)]]"; }
        else if (vCharAtu === "Ü")  { vTexto += "[[asc(220)]]"; }
        else if (vCharAtu === "à")  { vTexto += "[[asc(224)]]"; }
        else if (vCharAtu === "á")  { vTexto += "[[asc(225)]]"; }
        else if (vCharAtu === "â")  { vTexto += "[[asc(226)]]"; }
        else if (vCharAtu === "ã")  { vTexto += "[[asc(227)]]"; }
        else if (vCharAtu === "ä")  { vTexto += "[[asc(228)]]"; }
        else if (vCharAtu === "è")  { vTexto += "[[asc(232)]]"; }
        else if (vCharAtu === "é")  { vTexto += "[[asc(233)]]"; }
        else if (vCharAtu === "ê")  { vTexto += "[[asc(234)]]"; }
        else if (vCharAtu === "ë")  { vTexto += "[[asc(235)]]"; }
        else if (vCharAtu === "ì")  { vTexto += "[[asc(236)]]"; }
        else if (vCharAtu === "í")  { vTexto += "[[asc(237)]]"; }
        else if (vCharAtu === "î")  { vTexto += "[[asc(238)]]"; }
        else if (vCharAtu === "ï")  { vTexto += "[[asc(239)]]"; }
        else if (vCharAtu === "ò")  { vTexto += "[[asc(242)]]"; }
        else if (vCharAtu === "ó")  { vTexto += "[[asc(243)]]"; }
        else if (vCharAtu === "ô")  { vTexto += "[[asc(244)]]"; }
        else if (vCharAtu === "õ")  { vTexto += "[[asc(245)]]"; }
        else if (vCharAtu === "ö")  { vTexto += "[[asc(246)]]"; }
        else if (vCharAtu === "ù")  { vTexto += "[[asc(249)]]"; }
        else if (vCharAtu === "ú")  { vTexto += "[[asc(250)]]"; }
        else if (vCharAtu === "û")  { vTexto += "[[asc(251)]]"; }
        else if (vCharAtu === "ü")  { vTexto += "[[asc(252)]]"; }
        else if (vCharAtu.charCodeAt(0) === 13)  { vTexto += "[[asc(13)]]"; }
        else if (vCharAtu.charCodeAt(0) === 10)  { vTexto += "[[asc(10)]]"; }
        else if (vCharAtu.charCodeAt(0) === 9)   { vTexto += "[[asc(9)]]"; }
        else {
           vTexto += vCharAtu;
        }
        k++;
    }
//---
    return  vTexto;
}

//--------------------------------------------------------------------------------
function fg_Decodifica_Para_ISO8859_1(aTexto ) {

    var vTexto   = aTexto;
    var vCharAsc = new Array();
    var i1, i2, k, vAscIni, vAscFim;
    var vLen, vLenIni, vLenFim;
    var vCodAsc;
//---
//--->  o índice do vetor é seu número em decimal...
    for (k = 0; k <= 255; k++) {
        vCharAsc[k] = " ";   // inicialmente todos são branco 
    }
//---
    vCharAsc[9]   = String.fromCharCode(9) ;
    vCharAsc[10]  = String.fromCharCode(10) ;
    vCharAsc[13]  = String.fromCharCode(13) ;
    vCharAsc[33]  = "!";
    vCharAsc[34]  = "\"";
    vCharAsc[35]  = "#";
    vCharAsc[36]  = "$";
    vCharAsc[37]  = "%";
    vCharAsc[38]  = "&";
    vCharAsc[39]  = "'";
    vCharAsc[43]  = "+";
    vCharAsc[64]  = "@";
    vCharAsc[126] = "~";
    vCharAsc[128] = "Ç";
    vCharAsc[135] = "ç";
    vCharAsc[192] = "À";
    vCharAsc[193] = "Á";
    vCharAsc[194] = "Â";
    vCharAsc[195] = "Ã";
    vCharAsc[196] = "Ä";
    vCharAsc[200] = "È";
    vCharAsc[201] = "É";
    vCharAsc[202] = "Ê";
    vCharAsc[203] = "Ë";
    vCharAsc[204] = "Ì";
    vCharAsc[205] = "Í";
    vCharAsc[206] = "Î";
    vCharAsc[207] = "Ï";
    vCharAsc[210] = "Ò";
    vCharAsc[211] = "Ó";
    vCharAsc[212] = "Ô";
    vCharAsc[213] = "Õ";
    vCharAsc[214] = "Ö";
    vCharAsc[217] = "Ù";
    vCharAsc[218] = "Ú";
    vCharAsc[219] = "Û";
    vCharAsc[220] = "Ü";
    vCharAsc[224] = "à";
    vCharAsc[225] = "á";
    vCharAsc[226] = "â";
    vCharAsc[227] = "ã";
    vCharAsc[228] = "ä";
    vCharAsc[232] = "è";
    vCharAsc[233] = "é";
    vCharAsc[234] = "ê";
    vCharAsc[235] = "ë";
    vCharAsc[236] = "ì";
    vCharAsc[237] = "í";
    vCharAsc[238] = "î";
    vCharAsc[239] = "ï";
    vCharAsc[242] = "ò";
    vCharAsc[243] = "ó";
    vCharAsc[244] = "ô";
    vCharAsc[245] = "õ";
    vCharAsc[246] = "ö";
    vCharAsc[249] = "ù";
    vCharAsc[250] = "ú";
    vCharAsc[251] = "û";
    vCharAsc[252] = "ü";    
    
    vAscIni = "[[asc(";
    vAscFim = ")]]";
    vLenIni = vAscIni.length;
    vLenFim = vAscFim.length;
    i1      = vTexto.indexOf(vAscIni); 
    i2      = vTexto.indexOf(vAscFim);
    while ( (i1 >= 0) && (i2 >= 0) ) {
        if (i2 > i1) {
           vCodAsc   = vTexto.substring(i1+vLenIni, i2);   
           vLen      = vLenIni + vCodAsc.length + vLenFim;
           vCodAsc   = parseInt(vCodAsc,10);
           vTexto    = vTexto.substring(0, i1) + vCharAsc[vCodAsc] + vTexto.substring(i1+vLen, vTexto.length);
           i1        = vTexto.indexOf(vAscIni); 
           i2        = vTexto.indexOf(vAscFim);
        }
        else {
           i1 = -999;
           i2 = -999;
        }
    }    
//---
    return vTexto;
}
  
//--------------------------------------------------------------------------------
function fg_Ascii_Value (c) {
	// restrict input to a single character
	c = c . charAt (0);

	// loop through all possible ASCII values
	var i;
	for (i = 0; i < 256; ++ i)
	{
		// convert i into a 2-digit hex string
		var h = i . toString (16);
		if (h . length === 1)
			h = "0" + h;

		// insert a % character into the string
		h = "%" + h;

		// determine the character represented by the escape code
		h = unescape (h);

		// if the characters match, we've found the ASCII value
		if (h === c)
			break;
	}
//---        
	return i;

} // end-function fg_Ascii_Value

//--------------------------------------------------------------------------------
function fg_CheckBoxEstaChecked(aCheckBox) {

    var vCheckbox = document.getElementById(aCheckBox); 
    var vChecked;

    if (vCheckbox.checked) {
       vChecked = "S";
    } else {
       vChecked = "N";
   }

//---
   return vChecked;

} // end-function fg_StatusCheckBox

//------------------------------------------------------------------------------------------------------------
function fg_DataAAAAMMDDparaDD_MM_AAAA( aData ) {
   var vData    = aData;
   var vLen     = 0;
   var vDia     = '';
   var vMes     = '';
   var vAno     = '';

   vLen = vData.length;
   if (vLen === 8) {
      vDia  = vData.substring(6,8);
      vMes  = vData.substring(4,6);
      vAno  = vData.substring(0,4);
      vData = vDia + '/' + vMes + '/' + vAno;
   }
//---> Return..
   return vData;
}

//------------------------------------------------------------------------------------------------------------
function fg_DataEmAAAAMMDD( aData ) {
   var vData    = aData;
   var i = vLen = 0;
   var vDia     = '';
   var vMes     = '';
   var vAno     = '';

   vData = fg_TrimLeft(vData);
   vData = fg_TrimRight(vData);

   //---> Possível Data digitada com 6 digitos ?
   if ( (vData.length === 6) && (vData.indexOf('/') === -1) && (vData.indexOf('-') === -1 ) && (vData.indexOf('.') === -1) && (vData.indexOf('\\') === -1) )  {
      vData = vData.substring(0,2) + '/' + vData.substring(2,4) + '/' + vData.substring(4,6);
   }

   if (vData.length > 0) {
      i    = 0;
      vLen = vData.length -1;
//---> Dia..
      vDia = '';
      while ( (i <= vLen) && (vData.charAt(i) !== '-') && (vData.charAt(i) !== '/') && (vData.charAt(i) !== '.') && (vData.charAt(i) !== '\\'))  {
         vDia = vDia + vData.charAt(i);
         i++;
      }
      if ( (vDia <= 9) && (vDia.length < 2) )  {
         vDia = '0' + vDia;
      }
//---> Mes..
      i++;
      vMes = '';
      while ( (i <= vLen) && (vData.charAt(i) !== '-') && (vData.charAt(i) !== '/') && (vData.charAt(i) !== '.') && (vData.charAt(i) !== '\\'))  {
         vMes = vMes + vData.charAt(i);
         i++;
      }
      if ( (vMes <= 9) && (vMes.length < 2) ) {
         vMes = '0' + vMes;
      }
//---> Ano..
      i++;
      vAno = '';
      while (i <= vLen)  {
         vAno = vAno + vData.charAt(i);
         i++;
      }
      if ( (vAno >= 71) && (vAno <= 99) ) {
         vAno = '19' + vAno;
      }
      if ( (vAno >= 0) && (vAno <= 70) ) {
         vAno = '20' + vAno;
      }
      vData = vAno + vMes + vDia;
   }
   else {
      vData = "";
   }
//---> Return..
   return vData;
}

//------------------------------------------------------------------------------------------------------------
function fg_DataEmDD_MM_AAAA( aData ) {
   var vData    = aData;
   var i = vLen = 0;
   var vDia     = '';
   var vMes     = '';
   var vAno     = '';

//---> Data vazia ?
  vData = fg_TrimLeft(vData); vData = fg_TrimRight(vData);
  if (vData.length <= 0) {
     return "";
  }

//---> Data está só com 8 digitos ?
   if ( (vData.length === 8) && (vData.indexOf('/') === -1) && (vData.indexOf('-') === -1 ) && (vData.indexOf('.') === -1 ) && (vData.indexOf('\\') === -1) )  {
      vData = vData.substring(0,2) + '/' + vData.substring(2,4) + '/' + vData.substring(4,8);
   }
//---> Data está só com 6 digitos ?
   if ( (vData.length === 6) && (vData.indexOf('/') === -1) && (vData.indexOf('-') === -1 ) && (vData.indexOf('.') === -1 ) && (vData.indexOf('\\') === -1) )  {
      vData = vData.substring(0,2) + '/' + vData.substring(2,4) + '/' + vData.substring(4,6);
   }

   i    = 0;
   vLen = vData.length -1;
//---> Dia..
   vDia = '';
   while ( (i <= vLen) && (vData.charAt(i) !== '-') && (vData.charAt(i) !== '/') && (vData.indexOf('.') === -1 ) && (vData.charAt(i) !== '\\'))  {
      vDia = vDia + vData.charAt(i);
      i++;
   }
   if (vDia.length <= 1) {
      vDia = '0' + vDia;
   }
//---> Mes..
   i++;
   vMes = '';
   while ( (i <= vLen) && (vData.charAt(i) !== '-') && (vData.charAt(i) !== '/') && (vData.indexOf('.') === -1 ) && (vData.charAt(i) !== '\\'))  {
      vMes = vMes + vData.charAt(i);
      i++;
   }
   if (vMes.length <= 1) {
      vMes = '0' + vMes;
   }
//---> Ano..
   i++;
   vAno = '';
   while (i <= vLen)  {
      vAno = vAno + vData.charAt(i);
      i++;
   }
   if ( (vAno >= 71) && (vAno <= 99) ) {
      vAno = '19' + vAno;
   }
   if ( (vAno >= 0) && (vAno <= 70) ) {
      vAno = '20' + vAno;
   }

//---> Return..
   vData = vDia + "/" + vMes + "/" + vAno;
   return vData;
}

//--------------------------------------------------------------
function fg_ClicouRadio(aRadioButton, aNovoValor) {
    var vRadioButton = document.getElementsByName(aRadioButton);
    var vLenRadio    = vRadioButton.length;    
    var k;
    
    for (k = 0; k < vLenRadio; k++) {
        vRadioButton[k].checked = false;
	if (vRadioButton[k].value === aNovoValor) {
           vRadioButton[k].checked = true;
	}
    } 
    
} // end-function fg_ClicouRadio

//--------------------------------------------------------------
function fg_GetRadioValueSelected(aRadioButton) {
    var vRadioButton = document.getElementsByName(aRadioButton);
    var vLenRadio    = vRadioButton.length;    
    var k, vValorSelected = "";
    
    for (k = 0; k < vLenRadio; k++) {
        if (vRadioButton[k].checked === true) {
           vValorSelected = vRadioButton[k].value;
	     }
    } 

//---
    return  vValorSelected

} // end-function fg_GetRadioValueSelected

