function toggleSection(sectionName) {

	var heading = document.getElementById("Section_"+sectionName+"_heading");
	var content = document.getElementById("Section_"+sectionName+"_content");
	
	if(hasClass(content,"section-expanded"))
	{
		removeClass(heading,"section-heading-expanded");
		removeClass(content,"section-expanded");
		addClass(heading,"section-heading-collapsed");
		addClass(content,"section-collapsed");
	}
	else
	{
		removeClass(heading,"section-heading-collapsed");
		removeClass(content,"section-collapsed");
		addClass(heading,"section-heading-expanded");
		addClass(content,"section-expanded");
	}
}