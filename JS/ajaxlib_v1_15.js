var ajaxLoading_img_url = "https://image.s4.sfmc-content.com/lib/fe9115737666017a7c/m/3/ajax-loader.gif";

function parseScript(_source) {
	var source = _source;
	var scripts = new Array();

	// Strip out tags

	while(source.indexOf("<script") > -1 || source.indexOf("</"+"script") > -1) {

		var s = source.indexOf("<script");
		var s_e = source.indexOf(">", s);
		var e = source.indexOf("</script", s);
		var e_e = source.indexOf(">", e);

		// Add to scripts array
		scripts.push(source.substring(s_e+1, e));

		// Strip from source
		source = source.substring(0, s) + source.substring(e_e+1);

	}

	// Loop through every script collected and eval it
	for(var i=0; i<scripts.length; i++) {
		try {
			eval(scripts[i]);
		}
		catch(ex) {
			// do what you want here when a script fails
		}
	}

	// Return the cleaned source
	return source;
}

function processUrlString(urlString)
{
	var output = urlString;
	var indexFirst = urlString.indexOf('?');
	
	if(indexFirst == -1)
	{
		indexFirst = urlString.indexOf('&');
		
		if(indexFirst != -1)
			output = urlString.substring(0,indexFirst-1)+'?'+urlString.substring(indexFirst+1);
	}
	
	return output;
}

function ajaxLoading(elementId)
{
	document.getElementById(elementId).innerHTML = '<center><img src="'+ajaxLoading_img_url+'" border="0" alt="Loading, please wait..."/></center>';
}

function ajaxUpdate(elementId,urlAppendString,loaderId) {
	
	var xmlhttp = new XMLHttpRequest();
	
	xmlhttp.onreadystatechange=function()
	{
		  if (xmlhttp.readyState==4 && xmlhttp.status==200)
		  {
				document.getElementById(elementId).innerHTML=xmlhttp.responseText;
				parseScript(xmlhttp.responseText);
				/*if(evalString && (evalString != ""))
					eval(evalString);
				*/
		  }
	}

	var fullString = processUrlString(window.location + urlAppendString);
	
	if(fullString.length < 2000)
	{
		xmlhttp.open("GET",processUrlString(window.location + urlAppendString),true);
		xmlhttp.send();
	}
	else
	{
		xmlhttp.open("POST",window.location,true);
		xmlhttp.setRequestHeader("Content-type","application/x-www-form-urlencoded");
		xmlhttp.send(urlAppendString.substring(1));
	}
	
	if(loaderId)
		ajaxLoading(loaderId);
	else
		ajaxLoading(elementId);
}