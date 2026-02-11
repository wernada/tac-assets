function removeChildren(element) {

	if (element.hasChildNodes())
		while(element.childNodes.length >= 1)
			element.removeChild(element.firstChild);
}

function hasClass(ele,cls) {
	return ele.className.match(new RegExp('(\\s|^)'+cls+'(\\s|$)'));
}

function addClass(ele,cls) {
	if (!hasClass(ele,cls)) {
		ele.className += " "+cls;
	}
}

function removeClass(ele,cls) {
	if (hasClass(ele,cls)) {
		var reg = new RegExp('(\\s|^)'+cls+'(\\s|$)');
		ele.className=ele.className.replace(reg,' ');
	}
}

function trim(str) {
	return str.replace(/^\s\s*/, '').replace(/\s\s*$/, '');
}

function trimNonNumbers(strString)  {
 //  takes all non-numbers chars from a string	

   var strValidChars = "0123456789.";
   var strChar;
   var blnResult = "";

   //  test strString consists of valid characters listed above
   for (i = 0; i < strString.length; i++)
   {
	  strChar = strString.charAt(i);
	  if (strValidChars.indexOf(strChar) != -1)
	  {
		 blnResult += strChar;
		 break;
	  }
   }
   return blnResult;
}

function isNumeric(strString,decimalPoint,allowNegatives)  {
 //  check for valid numeric strings	

   var strValidChars = "0123456789";
   if(decimalPoint)
		strValidChars += decimalPoint;
   var strChar;
   var blnResult = true;

   if (strString.length == 0) return true;
   
   var firstIndex = 0;
   if(allowNegatives && (strString.charAt(0) == '-'))
		firstIndex = 1;

   //  test strString consists of valid characters listed above
   for (i = firstIndex; i < strString.length; i++)
   {
	  strChar = strString.charAt(i);
	  if (strValidChars.indexOf(strChar) == -1)
	  {
		 blnResult = false;
		 break;
	  }
   }
   return blnResult;
}

function isDate(value,format,separator) {
	try {
		var DayIndex, MonthIndex, YearIndex;
		
		switch(format)
		{
			case "dmy":	
				DayIndex = 0;
				MonthIndex = 1;
				YearIndex = 2;
				break;
				
			case "mdy":
				DayIndex = 1;
				MonthIndex = 0;
				YearIndex = 2;
				break;
				
			case "ymd":
				DayIndex = 2;
				MonthIndex = 1;
				YearIndex = 0;
				break;
		}
		
		var minYear = 1000;
		var maxYear = 9999;
 
		var SplitValue;
		if(separator)
			SplitValue = value.split(separator);
		else
		{
			value = value.replace(/-/g, "/").replace(/\./g, "/"); 
			SplitValue = value.split("/");
		}
		var OK = true;
		if (!(SplitValue[DayIndex].length == 1 || SplitValue[DayIndex].length == 2)) {
			OK = false;
		}
		if (OK && !(SplitValue[MonthIndex].length == 1 || SplitValue[MonthIndex].length == 2)) {
			OK = false;
		}
		if (OK && SplitValue[YearIndex].length != 4) {
			OK = false;
		}
		if (OK) {
			var Day = parseInt(SplitValue[DayIndex], 10);
			var Month = parseInt(SplitValue[MonthIndex], 10);
			var Year = parseInt(SplitValue[YearIndex], 10);
 
			if (OK = ((Year >= minYear) && (Year < maxYear))) {
				if (OK = (Month <= 12 && Month > 0)) {
					var LeapYear = (((Year % 4) == 0) && ((Year % 100) != 0) || ((Year % 400) == 0));
 
					if (Month == 2) {
						OK = LeapYear ? Day <= 29 : Day <= 28;
					}
					else {
						if ((Month == 4) || (Month == 6) || (Month == 9) || (Month == 11)) {
							OK = (Day > 0 && Day <= 30);
						}
						else {
							OK = (Day > 0 && Day <= 31);
						}
					}
				}
			}
		}
		return OK;
	}
	catch (e) {
		return false;
	}
}

function isPhoneNumber(strString)  {
 //  check for valid numeric strings	

   var strValidChars = "0123456789-()";
   var strChar;
   var blnResult = true;

   if (strString.length == 0) return true;

   //  test strString consists of valid characters listed above
   for (i = 0; i < strString.length; i++)
   {
	  strChar = strString.charAt(i);
	  if (strValidChars.indexOf(strChar) == -1)
	  {
		 blnResult = false;
		 break;
	  }
   }
   return blnResult;
}

function isEmailAddress(str) {

	var atpos = str.indexOf("@");
	var dotpos = str.lastIndexOf(".");
	if (atpos<1 || dotpos<atpos+2 || dotpos+2>=str.length)
		return false;
	return true;
}

// copyright 1999 Idocs, Inc. http://www.idocs.com
// Distribute this script freely but keep this notice in place
function enterNumbersOnly(myfield, e, dec)
{
	var key;
	var keychar;

	if (window.event)
	   key = window.event.keyCode;
	else if (e)
	   key = e.which;
	else
	   return true;
	keychar = String.fromCharCode(key);

	// control keys
	if ((key==null) || (key==0) || (key==8) || 
		(key==9) || (key==13) || (key==27) )
	   return true;

	// numbers
	else if ((("0123456789").indexOf(keychar) > -1))
	   return true;

	// decimal point jump
	else if (dec && (keychar == "."))
	   {
	   myfield.form.elements[dec].focus();
	   return false;
	   }
	else
	   return false;
}

function enterPhoneNumberOnly(myfield, e)
{
	var key;
	var keychar;

	if (window.event)
	   key = window.event.keyCode;
	else if (e)
	   key = e.which;
	else
	   return true;
	keychar = String.fromCharCode(key);

	// control keys
	if ((key==null) || (key==0) || (key==8) || 
		(key==9) || (key==13) || (key==27) )
	   return true;

	// numbers, hyphen and parenthesis
	else if ((("0123456789-()").indexOf(keychar) > -1))
	   return true;

	else
	   return false;
}

function sortCaseInsensitive(a, b) 
{ 
   var ret = 0;
   a = a.toLowerCase();b = b.toLowerCase();
   if(a > b) 
      ret = 1;
   if(a < b) 
      ret = -1; 
   return ret;
}

function getRadioButtonsValue(radioButtonsName)
{
	var radioButtons = document.getElementsByName(radioButtonsName);
	var radioButton, value;
	
	if(radioButtons)
	{
		for(i = 0; i < radioButtons.length; i++)
		{
			radioButton = radioButtons[i];
			
			if(radioButton.checked == true)
				return radioButton.value;
		}
	}

	return value;
}

function getSelectValue(selectId)
{
	var select = document.getElementById(selectId);
	var value;
	
	if(select)
	{
		var index = select.selectedIndex;
		value = select.options[index].value;
	}

	return value;
}

function setSelectValue(selectId,value)
{
	var select = document.getElementById(selectId);
	var optionValue;
	
	if(select)
	{		
		for(i = 0; i < select.options.length; i++)
		{
			optionValue = select.options[i].value;
			
			if(optionValue == value)
				select.selectedIndex = i;
		}
	}
}

function convertETdate(dateText)
{
	if(dateText && (dateText != ""))
	{
		var splitDateTime = dateText.split(" ");
		var splitDate = splitDateTime[0].split("/");
		var splitTime = splitDateTime[1].split(":");
		//var amPm = splitDateTime[2];
		
		var month = parseInt(splitDate[0]);
		var day = parseInt(splitDate[1]);
		var year = splitDate[2];
		var hour = parseInt(splitTime[0]);
		var min = splitTime[1];
		var sec = splitTime[2];
		
		month = (month < 10)?('0'+month):month;
		day = (day < 10)?('0'+day):day;
		//hour = (amPm == 'PM')?(hour+12):hour;
		hour = (hour < 10)?('0'+hour):hour;
		
		return parseInt(''+year+month+day+hour+min+sec);
	}
	else return 0;
}

function sortETdate(a, b)
{
	var aa = convertETdate(a[fdTableSort.pos]);
    var bb = convertETdate(b[fdTableSort.pos]);
	
	if(aa == bb)
		return 0;
	else if(aa > bb)
		return 1;
	else return -1;
}
