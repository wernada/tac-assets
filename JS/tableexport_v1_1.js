function writeNewTab(newTabString){

	newTab = window.open('','_blank');
	newTab.document.write(newTabString);
	newTab.focus();
}

function sortableTableContentsToString(tableId,editTableId) {

	var tableBody = document.getElementById(tableId).getElementsByTagName("tbody")[0];
	var editable = false;
	var output = '';
	var rowOutput;

	if(document.getElementById(editTableId))
		editable = true;
	
	if(tableBody)
	{
		var rows = tableBody.getElementsByTagName("tr");
		var currentRow, cells;
		
		for(i = 0; i < rows.length; i++)
		{
			currentRow = rows[i];
			rowOutput = '';
			
			if(hasClass(currentRow,"exportable") && !hasClass(currentRow,"invisibleRow"))
			{
				cells = currentRow.getElementsByTagName("td");	
								
				for(j = 0; j < cells.length; j++)					
					if(hasClass(cells[j],"exportable"))
						rowOutput += '\t' + cells[j].innerHTML;
						
				if(rowOutput.length > 0)
					rowOutput = rowOutput.substring(1) + '\n';
			}
			else if(editable && hasClass(currentRow,"cancelable") && !hasClass(currentRow,"invisibleRow"))
			{
				var rowId = currentRow.id.substring("result_row_".length);
				currentRow = document.getElementById("edit_row_"+rowId);
				
				if(currentRow)
				{
					cells = currentRow.getElementsByTagName("td");
					
					for(j = 0; j < cells.length; j++)					
						rowOutput += '\t' + cells[j].innerHTML;
							
					if(rowOutput.length > 0)
						rowOutput = rowOutput.substring(1) + '\n';
				}
			}

			output += rowOutput;
		}
	}
	
	return output;
}