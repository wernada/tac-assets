var tooltipPointerTop_img_url = "http://image.exct.net/lib/fec715797563037d/m/2/tooltip-pointer-top_v1_0.gif";
var tooltipPointerBottom_img_url = "http://image.exct.net/lib/fec715797563037d/m/2/tooltip-pointer-bottom_v1_0.gif";
var tooltipPointerLeft_img_url = "http://image.exct.net/lib/fec715797563037d/m/2/tooltip-pointer-left_v1_0.gif";
var tooltipPointerRight_img_url = "http://image.exct.net/lib/fec715797563037d/m/2/tooltip-pointer-right_v1_0.gif";

function alertTooltip(elementId,operation,position,text)
{
	var element = document.getElementById(elementId);
/*	
	var tooltipHTML = 
'					<span id="span_'+elementId+'">'+
'						<img id="pointer_'+elementId+'" class="tooltip-pointer-'+position+'" src="http://image.exct.net/lib/fec715797563037d/m/2/tooltip-pointer-'+position+'.gif" />'+
'						'+text+'<br />'+
'						<a href=\'javascript: alertTooltip("'+elementId+'","close","'+position+'");\'>Close</a>'+
'					</span>';
*/

	if((operation == "open") && !(document.getElementById("span_"+elementId)))
	{
		if(!hasClass(element,"tooltip"))
			element.className += " tooltip";
		if(!hasClass(element,"tooltip-"+position))
			element.className += " tooltip-"+position;
		//element.innerHTML += tooltipHTML;
		//var span = document.getElementById("span_"+elementId);
		
		var span = document.createElement('span');
		var pointerimage;
		span.id = "span_"+elementId;
		element.appendChild(span);
		
		switch(position)
		{
			case 'top':
				pointerimage = tooltipPointerTop_img_url;
				break;
				
			case 'bottom':
				pointerimage = tooltipPointerBottom_img_url;
				break;
			
			case 'left':
				pointerimage = tooltipPointerLeft_img_url;
				break;
			
			case 'right':
				pointerimage = tooltipPointerRight_img_url;
				break;
		}
		
		span.innerHTML = 
			'<img id="pointer_'+elementId+'" class="tooltip-pointer-'+position+'" src="'+pointerimage+'" />'+
			text+'<br />'+
			'<a href=\'javascript: alertTooltip("'+elementId+'","close","'+position+'");\'>Close</a>';

		var pointer = document.getElementById("pointer_"+elementId);
		
		var spanwidth = parseInt(span.offsetWidth);
		var spanheight = parseInt(span.offsetHeight);
		var elementheight = parseInt(element.offsetHeight);
		var elementwidth = parseInt(element.offsetWidth);		
		var spanpaddingTop = parseInt(window.getComputedStyle(span).paddingTop);
		var spanpaddingLeft = parseInt(window.getComputedStyle(span).paddingLeft);
		var spanborder = parseInt(window.getComputedStyle(span).borderTopWidth);
		var marginLeft, marginTop, pointerMarginTop, pointerMarginLeft, textAlign;
		
		switch(position)
		{
			case "left":
				marginLeft = - spanwidth - 5;
				marginTop = elementheight/2 - spanheight/2;
				pointerMarginTop = spanheight/2 -11 - spanpaddingTop - spanborder +1;
				pointerMarginLeft = spanwidth - spanpaddingLeft - spanborder - 1;
				textAlign = 'right';
				break;
				
			case "right":

				marginLeft = elementwidth + 5;
				marginTop = elementheight/2 - spanheight/2;
				pointerMarginTop = spanheight/2 -11 - spanpaddingTop - spanborder +1;
				pointerMarginLeft = -12 - spanpaddingLeft - spanborder +1;
				textAlign = 'left';
				break;
				
			case "top":
				marginLeft = elementwidth/2 - spanwidth/2;
				marginTop = - spanheight - 5;
				pointerMarginTop = spanheight -spanpaddingTop - spanborder - 1;
				pointerMarginLeft = spanwidth/2 -11 - spanpaddingLeft - spanborder +1;
				textAlign = 'left';
				break;
				
			case "bottom":
				marginLeft = elementwidth/2 - spanwidth/2;
				marginTop = elementheight + 5;
				pointerMarginTop = -12 -spanpaddingTop - spanborder +1;
				pointerMarginLeft = spanwidth/2 -11 - spanpaddingLeft - spanborder +1;
				textAlign = 'left';
				break;
		}

		span.style.position = "absolute";
		span.style.top = getPositionY(element) + marginTop;
		span.style.left = getPositionX(element) + marginLeft;
		span.style.textAlign = textAlign;
		pointer.style.marginTop = pointerMarginTop+"px";
		pointer.style.marginLeft = pointerMarginLeft+"px";
		
	}
	else if(operation == "close")
	{
		//var index = element.innerHTML.indexOf("					<span");
		//element.innerHTML = element.innerHTML.substring(0,index);
		if(hasClass(element,"tooltip"))
			removeClass(element,"tooltip");
		if(hasClass(element,"tooltip-"+position))
			removeClass(element,"tooltip-"+position);
		var span = document.getElementById("span_"+elementId);
		span.parentNode.removeChild(span);
	}
}

function getPositionY(oElement)
{
	var iReturnValue = 0;
	while(oElement != null) {
		iReturnValue += oElement.offsetTop;
		oElement = oElement.offsetParent;
	}
	return iReturnValue;
}

function getPositionX(oElement)
{
	var iReturnValue = 0;
	while(oElement != null) {
		iReturnValue += oElement.offsetLeft;
		oElement = oElement.offsetParent;
	}
	return iReturnValue;
}
