const pkt_name_arr=[];
const width_name_arr=[];
const part_name_arr=[];

let hondaSizesData = null;

// Load once when page loads
fetch("/static/honda_sizes.json")
    .then(response => response.json())
    .then(data => {
        hondaSizesData = data;
    });


// This function is to set the focus when the page loads for CTL, NCTL and Reshearing operations
function setFocusToTextBox(operation){
    var customer;
    if(operation == "Narrow_CTL"){
        document.getElementById("output_length").focus();

    }
    if(operation == "Reshearing"){
        document.getElementById("output_width").focus();
        //customer = cust_name_for_label(document.getElementById("customer").value);
        //document.getElementById("customer").value = customer;
    }
    if(operation == "CTL"){
        document.getElementById("output_length").focus();
    }

    // Set processing date as today's date and disable future dates
    // Get the current date
    var currentDate = new Date();

    // Format the date to yyyy-mm-dd
    var year = currentDate.getFullYear();
    var month = String(currentDate.getMonth() + 1).padStart(2, '0');
    var day = String(currentDate.getDate()).padStart(2, '0');
    var formattedDate = year + '-' + month + '-' + day;

    // Set the max attribute of the date picker input
    var processing_date = document.getElementById('processing_date');
    processing_date.setAttribute('max', formattedDate);

    //if customer is TTSS, make mill, mill id and material type readonly
    var customer = document.getElementById("customer").value;
    if (customer.startsWith("TT STEEL SERVICE INDIA"))
    {
        document.getElementById('mill_id').readOnly = true;
        document.getElementById('mill').readOnly = true;
        document.getElementById('grade').readOnly = true;
        document.getElementById('mat_type').readOnly = true;
        //document.getElementById('scams_no').readOnly = true;
        document.getElementById('coating').readOnly = true;
    }

    var table = document.getElementById('packet_names');
    var packet_name;
    for (let i = 1; i < table.rows.length; i++) {
            const row = table.rows[i];
            packet_name = row.cells[0].lastChild.data + 'X' + row.cells[1].lastChild.data + '-' +row.cells[2].lastChild.data;

            //In case of Honda 810 x 1010, the CTL and reshearing sizes are the same and the packet names are also the same
            //So, in case of reshearing I am adding operation to the packet_key

            if(operation == "Reshearing"){
                packet_name = packet_name + '+' + row.cells[3].lastChild.data;
            }

            // Traverse the cells in the current row
            pkt_name_arr.push(packet_name);
    }
}

//This function reloads the page if the user uses back to come to the page
//https://stackoverflow.com/questions/43043113/how-to-force-reloading-a-page-when-using-browser-back-button
window.addEventListener( "pageshow", function ( event ) {
  var historyTraversal = event.persisted ||
                         ( typeof window.performance != "undefined" &&
                              window.performance.navigation.type === 2 );
  if ( historyTraversal ) {
    // Handle page restore.
    window.location.reload();
  }
});

function length_of_coil(){
    var thickness = Number(document.getElementById("thickness").value);
    var input_material = document.getElementById("input_material").value;
    input_material = input_material.split(' x ')
    var width = Number(input_material[0]);
    var input_weight = Number(document.getElementById("input_weight").value);
    length_of_coil = input_weight/thickness/width/0.00000785;
    //if material is aluminium, the length has to be 3 times that of steel
    var grade = document.getElementById("grade").value;
    var mat_type = document.getElementById("mat_type").value;
    var mat_type_true = false;
    if(mat_type){
        if(mat_type.includes("ALUMINIUM")){
            mat_type_true = true;
        }
    }


    if(grade.includes("ALU ") || grade.includes("ALUMINIUM ") || mat_type_true){
        length_of_coil= length_of_coil*(7.85/2.71);
    }
    document.getElementById("length_of_coil").value = length_of_coil.toFixed(0);
}

// This function is to set the focus when the page loads for slitting operation
function setFocusToTextBox_Slit(operation){

        document.getElementById("output_width").focus();
        if(operation == "Mini_Slitting"){
            //add_row_for_length();
        }
        length_of_coil();

        //Set Processing Date and Setting date as today's date as max
        // Set processing date as today's date and disable future dates
    // Get the current date
    var currentDate = new Date();

    // Format the date to yyyy-mm-dd
    var year = currentDate.getFullYear();
    var month = String(currentDate.getMonth() + 1).padStart(2, '0');
    var day = String(currentDate.getDate()).padStart(2, '0');
    var formattedDate = year + '-' + month + '-' + day;

    // Set the max attribute of the date picker input
    var processing_date = document.getElementById('processing_date');
    processing_date.setAttribute('max', formattedDate);

    var setting_date = document.getElementById('setting_date');
    setting_date.setAttribute('max', formattedDate);

    //if customer is TTSS, make mill, mill id and material type readonly
    var customer = document.getElementById("customer").value;
    if (customer.startsWith("TT STEEL SERVICE INDIA"))
    {
        document.getElementById('mill_id').readOnly = true;
        document.getElementById('mill').readOnly = true;
        document.getElementById('grade').readOnly = true;
        document.getElementById('mat_type').readOnly = true;
        //document.getElementById('scams_no').readOnly = true;
        document.getElementById('coating').readOnly = true;
    }

    var table = document.getElementById('packet_names');
    var packet_name;
    var part_name;
    var part;
    for (let i = 1; i < table.rows.length; i++) {
            const row = table.rows[i];
            packet_name = row.cells[2].lastChild.data;

            // Traverse the cells in the current row
            if(part_name_arr.includes(packet_name)){

            }else{
                part_name_arr.push(packet_name);
            }
    }

}

//https://stackoverflow.com/questions/5629805/disabling-enter-key-for-form
//Disbale Enter key
window.addEventListener('keydown',function(e){if(e.keyIdentifier=='U+000A'||e.keyIdentifier=='Enter'||e.keyCode==13){if(e.target.nodeName=='INPUT'&&e.target.type=='text'){e.preventDefault();return false;}}},true);

//Disable Submit button once submit is pressed
window.addEventListener('beforeunload', function (e) {
  document.getElementById("submit").disabled = true;
});


function get_old_packet_names(table_id, table_row){
    var rowCount = table_row.offsetParent.parentElement.rowIndex;
    var total_rows = document.getElementById(table_id).rows.length;
    var current_row;
    console.log(pkt_name_arr);
    var old_packet_names = Array.from(pkt_name_arr);

    for( i=1;i<total_rows;i++){
        if(i != rowCount){
            current_row = document.getElementById(table_id).rows[i];

            var length =  Number(current_row.cells[1].lastChild.value);
            var width =  Number(current_row.cells[0].lastChild.value);
            var packet_name =  (current_row.cells[3].lastChild.value);
            var operation = document.getElementById("operation").value;

            packet_key = width + 'X' + length + '-' + packet_name;

            if(operation == "Reshearing"){
                packet_key = packet_key + '+' + operation;
            }

            old_packet_names.push(packet_key);


        }

    }
    return old_packet_names;

}

//This is a function to check if packet name has been repeated
function check_packet_name(table_id, table_row){
    // Get the row where the change was made and calculate the weight of the processed material
	var rowCount = table_row.offsetParent.parentElement.rowIndex;
	var last_row = document.getElementById(table_id).rows[rowCount];

    var length =  Number(last_row.cells[1].lastChild.value);
    var width =  Number(last_row.cells[0].lastChild.value);
    var packet_name =  (last_row.cells[3].lastChild.value);
    var operation = document.getElementById("operation").value;


    // Check if packet name not entered
    if(packet_name == ""){
         window.alert('Please enter packet name');
         last_row.cells[4].lastChild.value = '';
        last_row.cells[3].lastChild.focus();
    }

    var old_packet_names = get_old_packet_names(table_id, table_row);
    packet_key = width + 'X' + length + '-' + packet_name;

    //In case of Honda 810 x 1010, the CTL and reshearing sizes are the same and the packet names are also the same
    //So, in case of reshearing I am adding operation to the packet_key

    if(operation == "Reshearing"){
        packet_key = packet_key + '+' + operation;
    }



    if(old_packet_names.length > 0 && old_packet_names.includes(packet_key)){
        window.alert('Packet name is already used');
        last_row.cells[3].lastChild.value = '';
        last_row.cells[4].lastChild.value = '';
        last_row.cells[3].lastChild.focus();

    }else{
        //pkt_name_arr.push(packet_key);
    }


}

//This is a function to check if width name has been repeated
function check_width_name(table_id, table_row){
    // Get the row where the change was made and calculate the weight of the processed material
	var rowCount = table_row.offsetParent.parentElement.rowIndex;
	var last_row = document.getElementById(table_id).rows[rowCount];

    var width_name =  (last_row.cells[1].lastChild.value);

    //packet_key = width + 'X' + length + '-' + packet_name;

    if(width_name_arr.includes(width_name)){
        window.alert('Packet name is already used');
        last_row.cells[1].lastChild.value = '';
        last_row.cells[1].lastChild.focus();

    }else{
        width_name_arr.push(width_name);
    }


}

//This is a function to check if part name has been repeated
function check_part_name(table_id, table_row){
    // Get the row where the change was made and calculate the weight of the processed material
	var rowCount = table_row.offsetParent.parentElement.rowIndex;
	var last_row = document.getElementById(table_id).rows[rowCount];

    var part_name =  (last_row.cells[1].lastChild.value);
    var packet_name;

    var width_table = document.getElementById('numbers_pkts1');

    for(i=1;i<width_table.rows.length;i++){
        packet_name = part_name + width_table.rows[i].cells[1].lastElementChild.value;
        if(part_name_arr.includes(packet_name)){
            window.alert('Packet name is already used.' + packet_name);
            last_row.cells[1].lastChild.value = '';
            last_row.cells[1].lastChild.focus();

        }else{
            part_name_arr.push(part_name);
        }
    }


    //packet_key = width + 'X' + length + '-' + packet_name;

    /*if(part_name_arr.includes(part_name)){
        window.alert('Packet name is already used');
        last_row.cells[1].lastChild.value = '';
        last_row.cells[1].lastChild.focus();

    }else{
        part_name_arr.push(part_name);
    }*/


}


//This function will enable Lami Co if lamination is selected
function enable_lami_co(table_id, table_row){
    var rowCount = table_row.offsetParent.parentElement.rowIndex;
	var last_row = document.getElementById(table_id).rows[rowCount];

	var selectedOption = last_row.cells[2].firstElementChild.selectedIndex;
	var lami_type = last_row.cells[2].firstElementChild[selectedOption].innerText;


	if(lami_type.includes("Single Side")){
	    //console.log(last_row.cells[7].firstElementChild[0].innerText);
	    //last_row.cells[7].disabled = false;
	    last_row.cells[7].innerHTML ='<select id="lami_co_top" name="lami_co_top"><option value="">Select</option><option value="Futura">Futura</option><option value="SVS">SVS Pack</option><option value="Paragon">Paragon</option><option value="Superbright">Superbright</option><option value="Crystal">Crystal</option><option value="Packguard">Packguard</option><option value="Laser Lami VOM">Laser Lami VOM</option><option value="Other">Other</option></select>';
        last_row.cells[8].innerHTML ='<td><select id = "lami_co_top" name= "lami_co_top" ><option value = "No Lami">No Lami</option></select></td>';
        //last_row.cells[7].required = true;
        //last_row.cells[8].required = false;
	}
	else if(lami_type.includes("Double Side")){
	    //console.log(last_row.cells[7].firstElementChild[0].innerText);
	    //last_row.cells[7].disabled = false;
	    last_row.cells[7].innerHTML ='<select id="lami_co_top" name="lami_co_top"><option value="">Select</option><option value="Futura">Futura</option><option value="SVS">SVS Pack</option><option value="Superbright">Superbright</option><option value="Crystal">Crystal</option><option value="Packguard">Packguard</option><option value="Laser Lami VOM">Laser Lami VOM</option><option value="Other">Other</option></select>';
	    last_row.cells[8].innerHTML ='<select id="lami_co_top" name="lami_co_top"><option value="">Select</option><option value="Futura">Futura</option><option value="SVS">SVS Pack</option><option value="Superbright">Superbright</option><option value="Crystal">Crystal</option><option value="Packguard">Packguard</option><option value="Laser Lami VOM">Laser Lami VOM</option><option value="Other">Other</option></select>';
        //last_row.cells[7].required = true;
        //last_row.cells[8].required = true;
	}
	else if(lami_type.includes("No Lami")){
	    //console.log(last_row.cells[7].firstElementChild[0].innerText);
	    //last_row.cells[7].disabled = false;
	    last_row.cells[7].innerHTML ='<td><select id = "lami_co_top" name= "lami_co_top" ><option value = "No Lami">No Lami</option></select></td>'
	    last_row.cells[8].innerHTML ='<td><select id = "lami_co_top" name= "lami_co_top" ><option value = "No Lami">No Lami</option></select></td>'
        //last_row.cells[7].required = false;
        //last_row.cells[8].required = false;
	}


}

//This function will enable Lami Co if lamination is selected
function enable_lami_co_slitting(table_id, table_row){
    var rowCount = table_row.offsetParent.parentElement.rowIndex;
	var last_row = document.getElementById(table_id).rows[rowCount];

	var selectedOption = last_row.cells[2].firstElementChild.selectedIndex;
	var lami_type = last_row.cells[2].firstElementChild[selectedOption].innerText;


	if(lami_type.includes("Single Side")){
	    //console.log(last_row.cells[7].firstElementChild[0].innerText);
	    //last_row.cells[7].disabled = false;
	    last_row.cells[3].innerHTML ='<select id="lami_co_top" name="lami_co_top"><option value="">Select</option><option value="Futura">Futura</option><option value="SVS">SVS Pack</option><option value="Paragon">Paragon</option><option value="Superbright">Superbright</option><option value="Crystal">Crystal</option><option value="Packguard">Packguard</option><option value="Other">Other</option></select>';
        last_row.cells[4].innerHTML ='<td><select id = "lami_co_top" name= "lami_co_top" ><option value = "No Lami">No Lami</option></select></td>';
        //last_row.cells[7].required = true;
        //last_row.cells[8].required = false;
	}
	else if(lami_type.includes("Double Side")){
	    //console.log(last_row.cells[7].firstElementChild[0].innerText);
	    //last_row.cells[7].disabled = false;
	    last_row.cells[3].innerHTML ='<select id="lami_co_top" name="lami_co_top"><option value="">Select</option><option value="Futura">Futura</option><option value="SVS">SVS Pack</option><option value="Paragon">Paragon</option><option value="Superbright">Superbright</option><option value="Crystal">Crystal</option><option value="Packguard">Packguard</option><option value="Other">Other</option></select>';
	    last_row.cells[4].innerHTML ='<select id="lami_co_top" name="lami_co_top"><option value="">Select</option><option value="Futura">Futura</option><option value="SVS">SVS Pack</option><option value="Paragon">Paragon</option><option value="Superbright">Superbright</option><option value="Crystal">Crystal</option><option value="Packguard">Packguard</option><option value="Other">Other</option></select>';
        //last_row.cells[7].required = true;
        //last_row.cells[8].required = true;
	}
	else if(lami_type.includes("No Lami")){
	    //console.log(last_row.cells[7].firstElementChild[0].innerText);
	    //last_row.cells[7].disabled = false;
	    last_row.cells[3].innerHTML ='<td><select id = "lami_co_top" name= "lami_co_top" ><option value = "No Lami">No Lami</option></select></td>'
	    last_row.cells[4].innerHTML ='<td><select id = "lami_co_top" name= "lami_co_top" ><option value = "No Lami">No Lami</option></select></td>'
        //last_row.cells[7].required = false;
        //last_row.cells[8].required = false;
	}


}


// This function calculates the weight for CTL, NCTL and Reshearing functions
function for_packets_and_weight(table_id,table_row,operation){

   //The logic for checking duplicate packets is changed
   //The boys were not using tab button to move across fields and since the packet name was auto populated
   // The check_packet_name function was not called.

   // I have moved it here as numbers for the packet have to be added and so it can be checked
   // The check also has to be done before the weights are calculated, to avoid confusion

   check_packet_name('numbers_pkts', table_row)

   // Get the row where the change was made and calculate the weight of the processed material
	var rowCount = table_row.offsetParent.parentElement.rowIndex;
	var last_row = document.getElementById(table_id).rows[rowCount];
	//var numbers = Number(last_row.cells[3].lastChild.value);
	var thk = Number(document.getElementById('thickness').value);
	//var weight_pos = 5;
    var width =  Number(last_row.cells[0].lastChild.value);


    var length =  Number(last_row.cells[1].lastChild.value);

    var numbers =  Number(last_row.cells[4].lastChild.value);
    weight_pos = 5;

    var weight = (thk * width * length * numbers * 0.00000785)/1000;
    last_row.cells[weight_pos].lastChild.value = weight.toFixed(3);
    var rm_weight = Number(document.getElementById("weight").value);

    //if material is aluminium, the weight has to be 1/3 that of steel
    var grade = document.getElementById("grade").value;
    var mat_type = document.getElementById("mat_type").value;
    var mat_type_true = false;
    if(mat_type){
        if(mat_type.includes("ALUMINIUM")){
            mat_type_true = true;
        }
    }

    if(grade.includes("ALU ") || grade.includes("ALUMINIUM ") || mat_type_true){
        last_row.cells[weight_pos].lastChild.value = (weight/3).toFixed(3);
    }

    calculate_wt_and_cuts(table_id);


}

// This function calculates the weight for Trap NCTL and Reshearing functions
function for_packets_and_weight_trap(table_id,table_row,operation){

   // Get the row where the change was made and calculate the weight of the processed material
	var rowCount = table_row.offsetParent.parentElement.rowIndex;
	var last_row = document.getElementById(table_id).rows[rowCount];
	//var numbers = Number(last_row.cells[3].lastChild.value);
	var thk = Number(document.getElementById('thickness').value);
	//var weight_pos = 5;
    var width =  Number(last_row.cells[0].lastChild.value);


    var length1 =  Number(last_row.cells[1].lastChild.value);
    var length2 =  Number(last_row.cells[2].lastChild.value);

    var numbers =  Number(last_row.cells[5].lastChild.value);
    weight_pos = 6;

    var length = (length1+length2)/2;
    var weight = (thk * width * length * numbers * 0.00000785)/1000;
    last_row.cells[weight_pos].lastChild.value = weight.toFixed(3);
    var rm_weight = Number(document.getElementById("weight").value);

    //if material is aluminium, the weight has to be 1/3 that of steel
    var grade = document.getElementById("grade").value;
    var mat_type = document.getElementById("mat_type").value;
    var mat_type_true = false;
    if(mat_type){
        if(mat_type.includes("ALUMINIUM")){
            mat_type_true = true;
        }
    }

    if(grade.includes("ALU ") || grade.includes("ALUMINIUM ") || mat_type_true){
        last_row.cells[weight_pos].lastChild.value = (weight/3).toFixed(3);
    }

    calculate_wt_and_cuts_trap(table_id);
}


// To calculate processed weight and no of cuts every time numbers are changed
function calculate_wt_and_cuts(table_id){
    var table = document.getElementById(table_id);
    var total_processed_wt =0;
    var total_cuts = 0;
    var total_pkts;
    for (var i = 1, row; row = table.rows[i]; i++) {
        total_processed_wt += Number(row.cells[5].lastChild.value);
        total_cuts += Number(row.cells[4].lastChild.value);

    }
    //var total_order_wt = Number(document.getElementById("order_wt").value);
    //var completed_proc_wt = Number(document.getElementById("tot_proc_wt").value);
    //var scrap_wt = total_order_wt - total_processed_wt - completed_proc_wt ;


    document.getElementById("total_processed_wt").value = Number(total_processed_wt.toFixed(3));
    document.getElementById("total_cuts").value = total_cuts;
    document.getElementById("total_packets").value = table.rows.length - 1;

    validate();

    //document.getElementById("balance_wt").value = scrap_wt.toFixed(3);
    //document.getElementById("scrap_wt").value = Number(scrap_wt.toFixed(3));
}

// To calculate processed weight and no of cuts every time numbers are changed
function calculate_wt_and_cuts_trap(table_id){
    var table = document.getElementById(table_id);
    var total_processed_wt =0;
    var total_cuts = 0;
    var total_pkts;
    for (var i = 1, row; row = table.rows[i]; i++) {
        total_processed_wt += Number(row.cells[6].lastChild.value);
        total_cuts += Number(row.cells[5].lastChild.value);

    }
    //var total_order_wt = Number(document.getElementById("order_wt").value);
    //var completed_proc_wt = Number(document.getElementById("tot_proc_wt").value);
    //var scrap_wt = total_order_wt - total_processed_wt - completed_proc_wt ;


    document.getElementById("total_processed_wt").value = Number(total_processed_wt.toFixed(3));
    document.getElementById("total_cuts").value = total_cuts;
    document.getElementById("total_packets").value = table.rows.length - 1;

    validate();

    //document.getElementById("balance_wt").value = scrap_wt.toFixed(3);
    //document.getElementById("scrap_wt").value = Number(scrap_wt.toFixed(3));
}

function time_taken(){
   var t1 = document.getElementById("start_time").value;
   var t2 = document.getElementById("end_time").value;

   var parts = t1.split(':');
   var d1 = Number(parts[0])*60 + Number(parts[1]);
   parts = t2.split(':');
   var d2 = Number(parts[0])*60 + Number(parts[1]);
   // this would also work
   // d2.toTimeString().substr(0, d2.toTimeString().indexOf(' '));
   if(d2>d1){
    var diff =  d2 - d1;
    document.getElementById("processing_time").value = diff;
   }
   else{
    document.getElementById("end_time").value = "";
    alert("Please re-enter the time. End time must be greater than start time");
    document.getElementById("start_time").focus();
   }
    validate();
    validateLami();
}

function time_taken_setting(){
   var t1 = document.getElementById("setting_start_time").value;
   var t2 = document.getElementById("setting_end_time").value;
   var parts = t1.split(':');
   var d1 = Number(parts[0])*60 + Number(parts[1]);
   parts = t2.split(':');
   var d2 = Number(parts[0])*60 + Number(parts[1]);
   // this would also work
   // d2.toTimeString().substr(0, d2.toTimeString().indexOf(' '));
   if(d2>=d1){
    var diff =  d2 - d1;
    document.getElementById("setting_time").value = diff;
   }
   else{
    document.getElementById("setting_end_time").value = "";
    alert("Please re-enter the time. End time must be greater than start time");
    document.getElementById("setting_start_time").focus();
   }
}
function change_part_length(table_id){
    var table = document.getElementById(table_id);
    var total_processed_wt =0;
    var total_length = 0;
    var total_parts = 0;
    for (var i = 1, row; row = table.rows[i]; i++) {
        total_length += Number(row.cells[0].lastChild.value);
    }
    document.getElementById("total_length").value = total_length;
    document.getElementById("total_parts").value = table.rows.length-1;
    if(document.getElementById("total_width").value){
    get_part_weight();
   }

}

function change_width(table_id){
    var table = document.getElementById(table_id);
    var total_width =0;

    for (var i = 1, row; row = table.rows[i]; i++) {
        total_width += Number(row.cells[0].lastChild.value);
    }
    document.getElementById("total_width").value = total_width;

    var rm_size = document.getElementById('input_material').value;
    rm_size = rm_size.split(' x ');
    var rm_width = rm_size[0];

    if(total_width > rm_width){
        alert('Processed width is greater than Input material width. Please check');
        document.getElementById('submit').disabled = true;
    }
    else{
        document.getElementById('submit').disabled = false;
    }
   if(document.getElementById("total_length").value){
    get_part_weight();
   }

}

//Calculates processed weight for slitting
function get_part_weight(){
    var total_length = Number(document.getElementById("total_length").value);
    var steel_density = 0.00000785;
    var aluminium_density = 0.0000027;
    var thickness = Number(document.getElementById("thickness").value);
    var input_material = (document.getElementById("input_material").value);
    var grade = document.getElementById("grade").value;
    var mat_type = document.getElementById("mat_type").value;

    input_material = input_material.split("x");

    var width = Number(input_material[0]);
    rm_wt = Number(document.getElementById("input_weight").value);

    var operation = document.getElementById("operation").value;

    if(operation == "Mini_Slitting"){
        width= document.getElementById("total_width").value;
    }

    var mat_type_true = false;
    if(mat_type){
        if(mat_type.includes("ALUMINIUM")){
            mat_type_true = true;
        }
    }

    if(grade.includes("ALU ") || grade.includes("ALUMINIUM ") || mat_type_true){
        var total_processed_wt = thickness * width * total_length * aluminium_density;
        var coil_length = rm_wt/thickness/width/aluminium_density;
        document.getElementById("total_processed_wt").value = total_processed_wt.toFixed(3);
    }else{
        var total_processed_wt = thickness * width * total_length * steel_density;
        var coil_length = rm_wt/thickness/width/steel_density;
        document.getElementById("total_processed_wt").value = total_processed_wt.toFixed(3);
    }

    var allowance = 1.022;
    if((total_processed_wt ) > allowance*rm_wt){
        alert('Processed wt is greater than Input material weight. Please check');
        document.getElementById('submit').disabled = true;
    }
    else{
        document.getElementById('submit').disabled = false;
    }

    //var total_order_wt = Number(document.getElementById("order_wt").value);
    //var completed_proc_wt = Number(document.getElementById("tot_proc_wt").value);
    //var scrap_wt = total_order_wt - total_processed_wt - completed_proc_wt ;


    //document.getElementById("balance_wt").value = scrap_wt.toFixed(3);

    //validate();
}

function add_row_for_length(){
    var input_size_tbl = document.getElementById('numbers_pkts1');
    var input_material, newHTML;
    var input_mtrl_array = [];
    var html = '<tr><td><input type = "text" id="ip_sz_for_length" value = "%input_sz%" readonly></td><td><input type="number" id="length_run_for_sz" value = ""></td><td><input type="number" id="no_of_parts_for_sz" value = "" readonly><td><input type="number" id="wt_run_for_sz" value = "" readonly></td></tr>'
    for(i=1;i<input_size_tbl.rows.length;i++){
        if (input_mtrl_array.includes(input_size_tbl.rows[i].cells[0].childNodes[0].value)== false){
            input_mtrl_array.push(input_size_tbl.rows[i].cells[0].childNodes[0].value);
        }
    }
    for(i=0;i<input_mtrl_array.length;i++){
        newHTML = html.replace('%input_sz%', input_mtrl_array[i]);
        document.getElementById('length_processed').insertAdjacentHTML('beforeend', newHTML);
    }

}

function addRowPartsTable(tableID){
    var table = document.getElementById(tableID);

    var rowCount = table.rows.length;
    var row = table.insertRow(rowCount);
}

function addRow(tableID)
	 {

			var table = document.getElementById(tableID);
			var operation = document.getElementById("operation").value;

			var rowCount = table.rows.length;
			if (tableID == "numbers_pkts") {
                var row_check = document.getElementById(tableID).rows[rowCount-1];
                if (!getLamiState(row_check)){
                    alert("Please enter lami company");
                return;
                }
            }

			var row = table.insertRow(rowCount);
            if(tableID == "part_tbl" || tableID == "numbers_pkts"){
                console.log("Before:", row.id, "rowCount =", rowCount);
                row.id = rowCount;
                console.log("After:", row.id);
            }
			var last_row = document.getElementById(tableID).rows[rowCount-1];


			var colCount = table.rows[1].cells.length;

			for(var i=0; i<colCount; i++) {

                    var newcell	= row.insertCell(i);

                    newcell.innerHTML = table.rows[1].cells[i].innerHTML;
                    newcell.hidden = table.rows[1].cells[i].hidden;

                    if(tableID == "numbers_pkts"){

                        if(newcell.lastElementChild.id == 'output_width' || newcell.lastElementChild.id == 'output_length'){
                            newcell.lastElementChild.value = last_row.cells[i].lastElementChild.value;
                    }

                    if(newcell.lastElementChild.id == 'packet_name'){
                        var str = last_row.cells[i].lastElementChild.value;
                        var index = str.length - 1;

                          while (index >= 0) {
                            if (/[a-zA-Z]/.test(str[index])) {
                              break;
                            }
                            index--;
                          }

                        var secondPart = parseInt(str.substring(index+1)) +1;
                        var firstPart;
                        if (secondPart > 9){
                            firstPart = str.substring(0, index+1);
                        }else{
                            firstPart = str.substring(0, index+2);
                        }



                        console.log(firstPart);
                        console.log(secondPart);
                        newcell.lastElementChild.value = firstPart + secondPart.toString();
                        //return [firstPart, secondPart];
                        }



                }

			}
    }

function validate(){
    var total_processed_wt, total_order_wt, completed_proc_wt, order_completed_chk, rm_wt;
    //total_processed_wt = Number(document.getElementById("total_processed_wt").value);
    //total_order_wt = Number(document.getElementById("order_wt").value);
    completed_proc_wt = Number(document.getElementById("total_processed_wt").value);
    operation = document.getElementById("operation").value;
    if(operation.includes("Slitting")){
        rm_wt = Number(document.getElementById("input_weight").value);
    }else{
        rm_wt = Number(document.getElementById("weight").value);
    }
    order_completed_chk = true;
    total_processed_wt = 0;

    //if (total_order_wt*0.98 > (total_processed_wt + completed_proc_wt)){
    //    order_completed_chk = confirm("Order weight is greater than Processing Weight. Should the order be marked complete? /nPress OK to mark order complete");
    //    }
    //if(order_completed_chk == false){
    //    document.getElementById("balance_wt").value = 0;
    //}

    // If RM weight is more then the check of 7% is ok. But when RM weight is less, then  5% margin becomes less
    // So, when RM less than 3MT, I am giving an allowance of 8%

    var allowance = 1.02;
    if(rm_wt < 3){
        allowance = 1.03;
    }

    if((total_processed_wt + completed_proc_wt) > allowance*rm_wt){
        alert('Processed wt is greater than Input material weight. Please check');
        document.getElementById('submit').disabled = true;
    }
    else{
        document.getElementById('submit').disabled = false;
    }


 }

function print_label(){
   var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var data = "";
    var size_pos = 4;
    var fg_table = document.getElementById('fg_table');
    for(i=0;i<10;i++){
        // This is because size has been made a text box to give more flexibility
        if(i==4){
            data = data + fg_table.rows[rowId].cells[size_pos].lastChild.value + '&';
        }else{
            data = data + fg_table.rows[rowId].cells[i].lastChild.data + '&';
        }

    }
    // Since Comments and 2nd customer are text boxes; we will have to take value and not data property
    var comment_pos = 10;
    //if(fg_table.rows[rowId].cells[comment_pos].lastChild.value != ""){
    data = data + fg_table.rows[rowId].cells[comment_pos].lastChild.value + '&';
    //}
    var second_customer_pos = 11;
    var customer_pos = 2;
    if(fg_table.rows[rowId].cells[customer_pos].lastChild.data == "TSDPL"){
        data = data + fg_table.rows[rowId].cells[second_customer_pos].lastChild.value ;
    }
    var new_page;

    new_page = window.open('print_label_slit?' + data);
    //new_page.document.write("output");
}

function print_label_slit_new(){
    var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var data = "";
    var size_pos = 0;
    var coil_length_pos = 1;
    var packet_name_pos = 2;
    var second_customer_pos = 3;
    var net_wt_pos = 4;
    var gross_wt_pos = 5;
    var lamination_pos = 6;
    var batch_no_pos = 7;
    var top_comment_pos = 8;
    var comment_pos = 9;
    var status_pos = 10;
    var label_format_pos = 11;

    var fg_table = document.getElementById('fg_table');

    //Keeping same format as other stickers for ease of processing in print_label.js
    data += document.getElementById('lbl_smpl_no').value + '&';
    data += document.getElementById('lbl_prod_date').value + '&';
    data += document.getElementById('lbl_customer').value + '&';
    data += document.getElementById('lbl_machine').value + '&';
    data += fg_table.rows[rowId].cells[size_pos].lastChild.value + '&';
    data += fg_table.rows[rowId].cells[coil_length_pos].lastChild.value + '&';
    data += fg_table.rows[rowId].cells[packet_name_pos].lastChild.value + '&';
    data += fg_table.rows[rowId].cells[lamination_pos].lastChild.value + '&';
    data += document.getElementById('lbl_mill_id').value + '&';
    data += document.getElementById('lbl_grade').value + '&';
    data += document.getElementById('lbl_mill').value + '&';
    data += fg_table.rows[rowId].cells[comment_pos].lastChild.value + '&';
    data += fg_table.rows[rowId].cells[second_customer_pos].lastChild.value + '&';
    data += document.getElementById('lbl_mat_type').value + '&';
    data += document.getElementById('lbl_scams_no').value + '&';

    //Adding blanks for coating, part_no
    data += '&' + '&';
    data += fg_table.rows[rowId].cells[batch_no_pos].lastChild.value + '&';
    data += fg_table.rows[rowId].cells[net_wt_pos].lastChild.value + '&';
    data += fg_table.rows[rowId].cells[gross_wt_pos].lastChild.value + '&';
    data += fg_table.rows[rowId].cells[top_comment_pos].lastChild.value + '&';
    data += SLIT_LABEL_SIZE + '&';
    data += fg_table.rows[rowId].cells[status_pos].lastChild.value + '&';
    data += document.getElementById('lbl_qc_name').value;

    var sticker_text = '';

    //sticker_text += document.getElementById('lbl_smpl_no').value + ';;';
    //sticker_text   += document.getElementById('lbl_packet_name').value + ';;';
    sticker_text += data.replaceAll('&',';;') ;
    document.getElementById('stickers').value = sticker_text;


    var new_page;
    if(document.getElementById('lbl_format').value == "TSL"){
        new_page = window.open('print_label_tsl?' + data);
    }else{
        new_page = window.open('print_label?' + data);
    }

    // Create a new FormData object from the form
    var fieldValue = document.getElementById('stickers').value;

    // Create an object with the field data
    var data = {
        fieldName: fieldValue // Replace 'fieldName' with the key you want to use for the field in the JSON
    };

    // Convert the object to a JSON string
    var json = JSON.stringify(data);

     // Use fetch to send the data to the Flask server
    fetch('/process_data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: json
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });

    document.getElementById('stickers').value = '';

    add_net_wt_row(fg_table.rows[rowId].cells[packet_name_pos].lastChild.value, fg_table.rows[rowId].cells[net_wt_pos].lastChild.value, fg_table.rows[rowId].cells[second_customer_pos].lastChild.value);

}

function print_label_new(){
    lbl_format = document.getElementById('lbl_format').value;
    lbl_format_size = document.getElementById('lbl_format_size').value;
    var fg_table = document.getElementById('label_table');
    var data = "";
    data += document.getElementById('lbl_smpl_no').value + '&';
    data += document.getElementById('lbl_prod_date').value + '&';
    data += document.getElementById('lbl_customer').value + '&';
    data += document.getElementById('lbl_machine').value + '&';
    data += document.getElementById('lbl_size').value + '&';
    data += document.getElementById('lbl_numbers').value + '&';
    data += document.getElementById('lbl_packet_name').value + '&';
    data += document.getElementById('lbl_lamination').value + '&';
    data += document.getElementById('lbl_mill_id').value + '&';
    data += document.getElementById('lbl_grade').value + '&';
    data += document.getElementById('lbl_mill').value + '&';
    data += document.getElementById('lbl_comment').value + '&';
    data += document.getElementById('lbl_2nd_customer').value + '&';
    data += document.getElementById('lbl_mat_type').value + '&';
    data += document.getElementById('lbl_scams_no').value + '&';
    data += document.getElementById('lbl_coating').value + '&';
    data += document.getElementById('lbl_part_no').value + '&';
    data += document.getElementById('lbl_batch_no').value + '&';
    data += document.getElementById('lbl_net_wt').value + '&';
    data += document.getElementById('lbl_gross_wt').value + '&';
    data += document.getElementById('lbl_top_comment').value + '&';
    data += document.getElementById('lbl_format_size').value + '&';
    data += document.getElementById('lbl_mat_status').value + '&';
    data += document.getElementById('lbl_qc_name').value + '&';

    var sticker_text = '';

    //sticker_text += document.getElementById('lbl_smpl_no').value + ';;';
    //sticker_text   += document.getElementById('lbl_packet_name').value + ';;';
    sticker_text += data.replaceAll('&',';;') ;
    document.getElementById('stickers').value = sticker_text;



    var new_page;
    if(document.getElementById('lbl_format').value == "TSL"){
        new_page = window.open('print_label_tsl?' + data);
    }else{
        new_page = window.open('print_label?' + data);
    }

    // Create a new FormData object from the form
    var fieldValue = document.getElementById('stickers').value;

    // Get the current page name without the full path or extension
    //This part is added so if the page is called from make old label, the net wt and second customer
    // can be added to the current stock record
    let pathParts = window.location.pathname.split('/');
    let currentPage = pathParts[pathParts.length - 1].split('.')[0]; // e.g., "print_old_label_format"


    // Create an object with the field data
    var data = {
        fieldName: fieldValue, // Replace 'fieldName' with the key you want to use for the field in the JSON
        sourcePage: currentPage
    };


    // Convert the object to a JSON string
    var json = JSON.stringify(data);

     // Use fetch to send the data to the Flask server
     // This adds the data to json, which is passed to python to be added to the sticker db
    fetch('/process_data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: json
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });

    document.getElementById('stickers').value = '';

     var net_wt = document.getElementById('lbl_net_wt').value;
     var second_customer = document.getElementById('lbl_2nd_customer').value;
     var rowId = document.getElementById('lbl_rowId').value;
     var numbers_table = document.getElementById('numbers_pkts');
     var cells_len = numbers_table.rows[rowId].cells.length;


     if (net_wt != ''){
     numbers_table.rows[rowId].cells[cells_len-2].lastChild.value = net_wt;
     }
     if (second_customer != ''){
     numbers_table.rows[rowId].cells[cells_len-1].lastChild.value = second_customer;
     }

}

function print_label_big(){
   var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var data = "";
    var fg_table = document.getElementById('fg_table');
    for(i=0;i<11;i++){
        data = data + fg_table.rows[rowId].cells[i].lastChild.value + '&';
    }
    // Since Comments and 2nd customer are text boxes; we will have to take value and not data property
    var comment_pos = 11;
    var mat_type_pos = 12;
    //if(fg_table.rows[rowId].cells[comment_pos].lastChild.value != ""){
    data = data + fg_table.rows[rowId].cells[comment_pos].lastChild.value + '&' ;
    //}
    var second_customer_pos = 12;

    var customer_pos = 2;
    if(fg_table.rows[rowId].cells[customer_pos].lastChild.value == "TSDPL"){
        data = data + fg_table.rows[rowId].cells[second_customer_pos].lastChild.value + '&';
        mat_type_pos = 13;
    }

    data = data + fg_table.rows[rowId].cells[mat_type_pos].lastChild.value;
    var new_page;

    new_page = window.open('print_label_big?' + data);
    //new_page.document.write("output");
}

function print_label_reshearing(){
   var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var data = "";
    var fg_table = document.getElementById('fg_table');
    for(i=0;i<10;i++){
        data = data + fg_table.rows[rowId].cells[i].lastChild.data + '&';
    }
    // Since Comments and 2nd customer are text boxes; we will have to take value and not data property
    var comment_pos = 10;
    var mat_type_pos = 11;
    //if(fg_table.rows[rowId].cells[comment_pos].lastChild.value != ""){
    data = data + fg_table.rows[rowId].cells[comment_pos].lastChild.value + '&' ;
    //}
    var second_customer_pos = 11;

    var customer_pos = 2;
    if(fg_table.rows[rowId].cells[customer_pos].lastChild.data == "TSDPL"){
        data = data + fg_table.rows[rowId].cells[second_customer_pos].lastChild.value + '&';
        mat_type_pos = 12;
    }

    data = data + fg_table.rows[rowId].cells[mat_type_pos].lastChild.value;
    var new_page;

    new_page = window.open('print_label_reshearing?' + data);
    //new_page.document.write("output");
}

//HTML displays the date in yyyy-mm-dd format. This is not suitable for the label.
// This function converts yyyy-mm-dd to dd/mm/yyyy
function change_date_format(date){
    var ddmmyyyy;
    date= date.split('-');
    ddmmyyyy = date[2] + '/' + date[1] + '/' + date[0];
    return ddmmyyyy;
}

//This function will manage the customer name for the label
function cust_name_for_label(customer){
    customer = customer.toLowerCase();
    // Start by removing pvt ltd or PRIVATE LIMITED or LIMITED or LTD in the name. Also remove anything after [
    customer = customer.replace("private",'');
    customer = customer.replace("limited",'');
    customer = customer.replace("pvt",'');
    customer = customer.replace("ltd",'');
    customer = customer.replaceAll(".",'');
    customer = customer.replaceAll("&",' and ');
    var _customer;
    _customer = customer;

    temp_customer = customer.split('[');
    customer =  temp_customer[0];
    var cust_name;
    var cust_split;

    if(customer.startsWith("veer o metal") || customer.startsWith("veer-o-metal")){
        cust_name= "Veer O Metals";
        if(_customer.includes("mkl")){
            cust_name= "Veer O Metals [MKL]";
        }
        if(_customer.includes("bel")){
            cust_name= "Veer O Metals [BEL]";
        }
        if(_customer.includes("jigani")){
            cust_name= "Veer O Metals [JIG]";
        }if(_customer.includes("haro")){
            cust_name= "Veer O Metals [HRL]";
        }if(_customer.includes("dabaspet")){
            cust_name= "Veer O Metals [DBS]";
        }
    }
    else if(customer.startsWith("ttp technolgies")){
        cust_name= "TTP Technologies";
    }
    else if(customer.startsWith("mpp technolgies")){
        cust_name= "MPP Technologies";
    }
    else if(customer.startsWith("nash industries")){
        cust_name= "Nash Industries";
        if(_customer.includes("38/1")){
            cust_name= "Nash Industries [NGR]";
        }
        if(_customer.includes("70  and  104")){
            cust_name= "Nash Industries [DBS]";
        }

        if(_customer.includes("102") || _customer.includes("236") || _customer.includes("247")){
            cust_name= "Nash Industries [PNY]";
        }
        if(_customer.includes("PLOT-2")){
            cust_name= "Nash Industries [JGN]";
        }
        if(_customer.includes("30/1,31/3")){
            cust_name= "Nash Industries [JGN]";
        }
    }
    else if(customer.startsWith("balmer lawrie")){
        cust_name= "Balmer Lawrie";
    }
    else if(customer.startsWith("metal storage")){
        cust_name= "Metal Storage";
    }
    else if(customer.startsWith("bharat metal")){
        cust_name= "Bharat Metal";
    }
    else if(customer.startsWith("aditya auto")){
        cust_name= "Aditya Auto";
    }
    else if(customer.startsWith("satrac eng")){
        cust_name= "SATRAC";
    }
    else if(customer.startsWith("mallik eng")){
        cust_name= "Mallik Engg";
    }
    else if(customer.startsWith("kanunga")){
        cust_name= "Kanunga Extrusion";
    }
    else if(customer.startsWith("sun zone")){
        cust_name= "SUN ZONE SOLAR";
    }
    else if(customer.startsWith("tata steel downstream products")){
        cust_name= "TSDPL";
    }
    else if(customer.startsWith("honda")){
        cust_name= "HONDA";
    }
    else if(customer.startsWith("tt steel")){
        cust_name= "TTSSI";
    }
    else if(customer.startsWith("jr and ")){
        cust_name= "J R AND COMPANY";
    }
    else if(customer.startsWith("vns ")){
        cust_name= "VNS";
    }
    else if(customer.startsWith("ets - lindgren ")){
        cust_name= "ETS - LINDGREN ENG";
    }
    else{
        cust_split = customer.split(' ');
        if(cust_split.length >=2){
            customer = cust_split[0] + ' ' + cust_split[1];
        }
        cust_name = customer.toUpperCase();
    }

    return cust_name;
}

//This is for label in new format for slitting
function make_label_new_slit(th){

    qc_name = document.getElementById("names_of_qc").value;
    if(!qc_name){
        window.alert("QC Name is not entered.");
        return; // Exit the function
    }
    var prod_date = document.getElementById("processing_date").value;
    if(prod_date == ""){
        window.alert("Date is not entered.");
        return; // Exit the function
    }

    var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var row_id = th.parentNode.id;

    var width_table = document.getElementById('numbers_pkts1');
    var parts_table = document.getElementById('part_tbl');
    var fg_table = document.getElementById('fg_table');

    //Get values for the rows
    //Row 1
    var smpl_no = document.getElementById("smpl_no").value;

    prod_date = change_date_format(prod_date);
    var machine = document.getElementById("operation").value;

    //Row 2
    var mill_name = document.getElementById("mill").value;
    mill_name = mill_name.split(' ');
    var mill;
    if(mill_name[0] == ''){
        mill = "MILL"
    }else{
        mill = mill_name[0];
    }
    var mill_id = document.getElementById("mill_id").value;
    if(mill_name[0] == ''){
        mill = "MILL"
    }else{
        mill = mill_name[0];
    }
    if(mill_id == ''){
     mill_id = 'N/A';
    }
    var customer = document.getElementById("customer").value;
    customer = cust_name_for_label(customer);

    //Row 3
    var grade_field = document.getElementById("grade").value;
    var grade_coating = "";
    //Grade. Check if grade exists
    /*if (grade_field.includes("GRADE")){
        grade = grade_field.split("GRADE").pop();
        grade_coating = grade.split(' ');
        grade=grade_coating[0];
        grade = grade.slice(1);
        grade = grade.replace('.','');

    }*/

    var material_type = '';
    var grade = '';
    var coating = '';
    var scams_no = '';
    var incoming_date = (document.getElementById('incoming_date').value);
    incoming_date = incoming_date.split('/');
    var new_incoming_date = incoming_date[1] + '/' + incoming_date[0] + '/' + incoming_date[2];
    new_incoming_date = new Date(new_incoming_date);
    var check_date = new Date("04/25/2023");


    if (grade_field.length > 0){
    if(new_incoming_date < check_date){
        grade_field = grade_field.split(';');
        //Material Type
        /*var mat_type = grade_field.split("ID");

        mat_type = mat_type[0].split("GRADE");
        var material_type = mat_type[0];
        material_type = material_type.replaceAll('COIL','');
        material_type = material_type.replaceAll('SHEETS','');
        material_type = material_type.replaceAll('.','');*/
        material_type = grade_field[0];
        material_type = material_type.replaceAll('COILS','');
        material_type = material_type.replaceAll('COIL','');
        material_type = material_type.replaceAll('SHEETS','');
        material_type = material_type.replaceAll('.','');
        material_type = material_type.replaceAll('MAT TYPE:','');

        for(i=1;i<grade_field.length;i++){
            if(grade_field[i].includes("GRADE")){
                grade = grade_field[i].split("GRADE").pop();
                grade = grade.replaceAll(':','');
                grade = grade.trim();
            }
            if(grade_field[i].includes("COATING")){
                coating = grade_field[i].split("COATING").pop();
                coating = coating.replaceAll(':','');
                coating = coating.trim();
            }

            if(grade_field[i].includes("SCAMS NO")){
                scams_no = grade_field[i].split("SCAMS NO").pop();
                scams_no = scams_no.replaceAll(':','');
                scams_no = scams_no.trim();
            }
        }
    }else{
            material_type = document.getElementById('mat_type').value;

            material_type = material_type.replaceAll('COILS','');
            material_type = material_type.replaceAll('COIL','');
            material_type = material_type.replaceAll('SHEETS','');
            material_type = material_type.replaceAll('.','');


            grade = document.getElementById('grade').value;
            scams_no = document.getElementById('scams_no').value;
            if(scams_no == 'None'){
                scams_no = '';
            }
            coating = document.getElementById('coating').value;
            if(coating == 'None'){
                coating = '';
            }
        }
    }
    else if(grade_field == ''){
        grade = 'N/A';
    }
    else{
        grade = grade_field;
    }

    //Populate the rows
    //Row 1
    document.getElementById('lbl_smpl_no').value = smpl_no;
    document.getElementById('lbl_prod_date').value = prod_date;
    document.getElementById('lbl_machine').value = machine;

    //Row 2
    document.getElementById('lbl_mill').value = mill;
    document.getElementById('lbl_mill_id').value = mill_id;
    document.getElementById('lbl_customer').value = customer;

    //Row 3
    document.getElementById('lbl_grade').value = grade.trimEnd();
    document.getElementById('lbl_mat_type').value = material_type.trimEnd();
    document.getElementById('lbl_scams_no').value = scams_no.trimEnd();
    document.getElementById('lbl_qc_name').value = qc_name;

    //If customer is TTSS grade, material type to be made read only
    var customer = document.getElementById("customer").value;
    if (customer.startsWith("TT STEEL SERVICE INDIA"))
    {
        document.getElementById('lbl_grade').readOnly = true;
        document.getElementById('lbl_mat_type').readOnly = true;
        //document.getElementById('lbl_scams_no').readOnly = true;
    }

    var lami_type;
    var lamination = parts_table.rows[rowId].cells[2].lastElementChild.selectedOptions[0].innerHTML;;


    var remarks = parts_table.rows[rowId].cells[7].lastChild.value;
    var input_lami = document.getElementById('input_lami').value;


    if(lamination == "No Lamination"){
        lami_type = " ";
        lamination = "";
    }else{
        lamination = lamination.split('-');
        lami_type = lamination[0].toUpperCase() + "LAMINATION";
        var top_lami_co = parts_table.rows[rowId].cells[3].lastElementChild.selectedOptions[0].innerHTML;
        var bottom_lami_co = parts_table.rows[rowId].cells[4].lastElementChild.selectedOptions[0].innerHTML;
        if(lami_type.includes('SINGLE SIDE')){
            if(top_lami_co == 'Select'){
                window.alert("Please Enter Lami Company");
                return;
            }else{
                remarks = remarks + "|TOPLAMI:" + top_lami_co + "|";
            }
        }
        if(lami_type.includes('DOUBLE SIDE')){
            if(top_lami_co == 'Select' || bottom_lami_co == 'Select'){
                window.alert("Please Enter Lami Company");
                return;
            }else{
                remarks = remarks + "|TOPLAMI:" + top_lami_co + "|BOTMLAMI:" + bottom_lami_co + "|" ;
            }
        }
    }

     if (lamination === "No Lamination" && input_lami.includes("Side")) {
          lamination = input_lami;
    }

    parts_table.rows[rowId].cells[7].lastChild.value = remarks;

    //FG_Table population
    var html = '<tr id= %id%>' +
            '<td><input type="text" style="width:100px;border: 0px none;" id="lbl_size" name="lbl_size" value="%size%"></td>' +
            '<td><input type="text" style="width:100px;border: 0px none;" id="lbl_coil_length" name="lbl_coil_length" value="%coil_length%"></td>' +
            '<td><input type="text" style="width:100px;" id="lbl_packet_name" name="lbl_packet_name" value="%packet_name%"></td>' +
            '<td><input type="text" style="width:130px;"  id="lbl_2nd_customer" name="lbl_2nd_customer"></td>' +
            '<td><input type="number" style="width:100px;"  id="lbl_net_wt" name="lbl_net_wt" onchange = "check_theory_wt_slit()"></td>' +
            '<td><input type="text" style="width:100px;" id="lbl_gross_wt" name="lbl_gross_wt"></td>' +
            '<td><input type="text" style="width:130px;"  id="lbl_lamination" name="lbl_lamination" value="%lamination%"></td>' +
            '<td><input type="text" style="width:130px;"  id="lbl_batch_no" name="lbl_batch_no"></td>' +
            '<td><input type="text" style="width:130px;"  id="lbl_top_comment" name="lbl_top_comment"></td>' +
            '<td><input type="text" style="width:130px;"  id="lbl_comment" name="lbl_comment"></td>' +
            '<td><input type="text" style="width:50px;"  id="lbl_mat_status" name="lbl_mat_status" value="%status%" readonly></td>' +

            '<td><select name ="lbl_format" id="lbl_format"><option value ="SMPL">SMPL</option>' +
            '<option value ="TTS">TTS</option><option value ="HONDA">HONDA</option>' +
            '<option value ="TSL">TSL</option></select></td>' +
            '<td><input type = "button" class="btn btn-default" value="Print" onclick="print_label_slit_new()"></td>' +
                        '<td><input type="checkbox" class="merge_chk" title="Select to merge"></td>' +
            '<td><select name="lbl_pack_method" id="lbl_pack_method" onchange="sync_pack_from_coil(this)"><option value="">Select</option><option value="Machine">Machine</option><option value="Manual">Manual</option><option value="No Packing">No Packing</option></select></td>' +
            '<td><input type="text" style="width:90px;border:0px none;" name="lbl_pack_style" id="lbl_pack_style" value="Single" readonly></td>' +
            '<td><select name="lbl_eye" id="lbl_eye" onchange="sync_pack_from_coil(this)"><option value="">Select</option><option value="Eye Vertical + Pallet">Eye Vertical + Pallet</option><option value="Eye Vertical + Pallet + Separator">Eye Vertical + Pallet + Separator</option><option value="Eye Horizontal">Eye Horizontal</option><option value="Eye Horizontal + Pallet">Eye Horizontal + Pallet</option></select></td>' +
            '<td><input type="text" style="width:50px;border:0px none;" name="lbl_merge_group" id="lbl_merge_group" value="" readonly></td>' +
            '<td><input type="text" name="lbl_theory_wt" id="lbl_theory_wt" value="%theory_wt%"></td></tr>';

    var part_length = parts_table.rows[rowId].cells[0].lastChild.value;
    var part_name = parts_table.rows[rowId].cells[1].lastChild.value;
    var newHTML = html.replace('%coil_length%', part_length);
    var newNEWHTML= '';
    var width, width_name, width_part_name, width_status;
    var thickness = document.getElementById("thickness").value;
    var id = 1;
    var theory_wt = 0;
    if (fg_table.rows.length >= 2){
        id = fg_table.rows.length;
    }

    //const fgTableBody = fgTable.querySelector('tbody');

      // Check if a row with this packet name already exists
      let existingRow = null;



    for(j=1;j<width_table.rows.length;j++){
        width = width_table.rows[j].cells[0].lastChild.value;
        if( width_table.rows[j].cells[0].lastChild.value == "0"){
            width = "BAL";
        }
        width_name = width_table.rows[j].cells[1].lastChild.value;
        width_status = width_table.rows[j].cells[2].lastElementChild.selectedOptions[0].innerHTML;
        size = thickness + " X " + width + " X Coil";
        theory_wt = parseFloat(thickness)*parseFloat(width)*parseFloat(part_length)*parseFloat(0.00000785);
        width_part_name = part_name + width_name;

        existingRow = null;   //reset for every width so one match cannot leak into the next width
        const rows = fg_table.querySelectorAll('tr');
        for (let i = 1; i < rows.length; i++) {
        const packetNameCell = rows[i].cells[2].lastChild.value;
        if (packetNameCell && packetNameCell === width_part_name) {
          existingRow = rows[i];
          break;
            }
        }
        if(existingRow == null){
        newNEWHTML = newHTML.replace('%packet_name%', width_part_name);
        newNEWHTML = newNEWHTML.replace('%size%', size);
        //newNEWHTML = newNEWHTML.replace('%coil_name%', width_part_name);
        newNEWHTML = newNEWHTML.replace('%status%', width_status);
        newNEWHTML = newNEWHTML.replace('%id%', id);
        newNEWHTML = newNEWHTML.replace('%theory_wt%', theory_wt.toFixed(3));
        newNEWHTML = newNEWHTML.replace('%lamination%', lamination);

        document.getElementById('fg_table').insertAdjacentHTML('beforeend', newNEWHTML);
        apply_wip_lock(document.getElementById('fg_table').rows[document.getElementById('fg_table').rows.length - 1]);
        id = id +1;
        }else if(existingRow.cells[FG.group] && existingRow.cells[FG.group].lastChild.value){
            window.alert('Packet ' + width_part_name + ' is already merged (' + existingRow.cells[FG.group].lastChild.value + '). Unmerge it first if you need to change it.');
        }else{

            existingRow.cells[0].lastChild.value = size;
            existingRow.cells[1].lastChild.value = part_length;
            existingRow.cells[10].lastChild.value = width_status;
            existingRow.cells[FG.theory].lastChild.value = theory_wt.toFixed(3);
            apply_wip_lock(existingRow);


            }
    }


}

//This function is to get details for the sticker for the specific part
function make__part_label_slit(th){
    var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var row_id = th.parentNode.id;

    var width_table = document.getElementById('numbers_pkts1');
    var parts_table = document.getElementById('part_tbl');
    var fg_table = document.getElementById('fg_table');
    var newHTML = '';
    var newNEWHTML = '';
    var id = 1;
    if (fg_table.rows.length > 2){
        id = fg_table.rows.length;
    };
    var part_length,part_name, width, width_name, width_part_name, size, prod_date;
    var html = '<tr id= %id%><td>%smpl_no%</td><td>%prod_date%</td><td>%customer%</td><td>%machine%</td><td><input type="text" id="size" name="size" value = "%size%"></td><td>%coil_length%</td><td>%coil_name%</td><td>%mill_id%</td><td>%grade%</td><td>%mill%</td><td><input type="text" id="comment" name="comment"></td><td><input type = "button" class="btn btn-default" value="Print" onclick="print_label()"></td></tr>'

    // If customer is TSDPL; 2nd customer field has to be added
    var customer = document.getElementById("customer").value;
    customer = cust_name_for_label(customer);
    /*if (customer == "TSDPL" ){
        html = '<tr id= %id%><td>%smpl_no%</td><td>%prod_date%</td><td>%customer%</td><td>%machine%</td><td><input type="text" id="size" name="size" value = "%size%"></td><td>%coil_length%</td><td>%coil_name%</td><td>%mill_id%</td><td>%grade%</td><td>%mill%</td><td><input type="text" id="comment" name="comment"></td><td><input type="text" id="customer2nd" name="customer2nd"></td><td><input type = "button" class="btn btn-default" value="Print" onclick="print_label()"></td></tr>'
    }*/

    var thickness = document.getElementById("thickness").value;

    var mill_id = document.getElementById("mill_id").value;
    var grade_field = document.getElementById("grade").value;
    var smpl_no = document.getElementById("smpl_no").value;
    var mill_name = document.getElementById("mill").value;
    mill_name = mill_name.split(' ');
    var mill;
    if(mill_name[0] == ''){
        mill = "MILL"
    }else{
        mill = mill_name[0];
    }
    if(mill_id == ''){
     mill_id = 'N/A';
    }
    if(grade = ''){
        grade = 'N/A';
    }


    //var customer2 = document.getElementById("customer2").value;

    var prod_date = document.getElementById("processing_date").value;
    prod_date = change_date_format(prod_date);
    if (grade_field.includes("GRADE")){
        grade = grade_field.split("GRADE").pop();
        grade = grade.slice(1);
        //grade_field = grade_field.split(".");
        //grade = grade_field[0];
    }
    else{
        grade = grade_field;
    }



    part_length = parts_table.rows[rowId].cells[0].lastChild.value;
    part_name = parts_table.rows[rowId].cells[1].lastChild.value;
    newHTML = html.replace('%coil_length%', part_length);
    newHTML = newHTML.replace('%grade%', grade);
    newHTML = newHTML.replace('%smpl_no%', smpl_no);
    newHTML = newHTML.replace('%customer%', customer);
    newHTML = newHTML.replace('%machine%', "Slitting");
    newHTML = newHTML.replace('%mill_id%', mill_id);
    newHTML = newHTML.replace('%prod_date%', prod_date);
    newHTML = newHTML.replace('%mill%', mill);

    for(j=1;j<width_table.rows.length;j++){
        width = width_table.rows[j].cells[0].lastChild.value;
        if( width_table.rows[j].cells[0].lastChild.value == "0"){
            width = "BAL";
        }
        width_name = width_table.rows[j].cells[1].lastChild.value;
        size = thickness + " X " + width + " x Coil";
        width_part_name = part_name + width_name;
        newNEWHTML = newHTML.replace('%coil_name%', width_part_name);
        newNEWHTML = newNEWHTML.replace('%size%', size);
        newNEWHTML = newNEWHTML.replace('%coil_name%', width_part_name);
        newNEWHTML = newNEWHTML.replace('%id%', id);
        document.getElementById('fg_table').insertAdjacentHTML('beforeend', newNEWHTML);
        id = id +1;
    }


}

//Fill label table for CTL
function make__part_label_ctl(th){
    var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var row_id = th.parentNode.id;

    var numbers_table = document.getElementById('numbers_pkts');
    //var parts_table = document.getElementById('part_tbl');
    var newHTML = '';
    var newNEWHTML = '';
    var id =1;
    var packet_nos,packet_name, output_length, width, width_part_name, size, prod_date, lamination, lami_type;
    var html = '<tr id= %id%><td><input type="text" style="width:130px;border: 0px none;" id="lab_smpl_no" name="lab_smpl_no" value="%smpl_no%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_prod_date" name="lab_prod_date" value="%prod_date%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_customer" name="lab_customer" value="%customer%"></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_machine" name="lab_machine" value="%machine%" readonly></td>' +
                '<td><input type="text" style="border: 0px none;" id="lab_size" name="lab_size" value="%size%"></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_numbers" name="lab_numbers" value="%numbers%" ></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_packet_no" name="lab_packet_no" value="%packet_no%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_lamination" name="lab_lamination" value="%lamination%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_mill_id" name="lab_mill_id" value="%mill_id%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_grade" name="lab_grade" value="%grade%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_mill" name="lab_mill" value="%mill%" readonly></td>' +
                '<td><input type="text" id="comment" name="comment"></td>' +
                '<td><input type="text" id="mat_type" name="mat_type" value = "%mat_type%"></td>' +
                '<td><input type = "button" class="btn btn-default" value="Print" onclick="print_label_big()"></td>';
                //+ '<td><input type = "button" class="btn btn-default" value="Export" id="export_to_excel" onclick="export_to_xls(event, this)"></td></tr>';

    // If customer is TSDPL; 2nd customer field has to be added
    var customer = document.getElementById("customer").value;
    customer = cust_name_for_label(customer);
    if (customer == "TSDPL"){
        html = '<tr id= %id%><td><input type="text" style="width:130px;border: 0px none;" id="lab_smpl_no" name="lab_smpl_no" value="%smpl_no%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_prod_date" name="lab_prod_date" value="%prod_date%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_customer" name="lab_customer" value="%customer%"></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_machine" name="lab_machine" value="%machine%" readonly></td>' +
                '<td><input type="text" style="border: 0px none;" id="lab_size" name="lab_size" value="%size%"></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_numbers" name="lab_numbers" value="%numbers%" ></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_packet_no" name="lab_packet_no" value="%packet_no%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_lamination" name="lab_lamination" value="%lamination%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_mill_id" name="lab_mill_id" value="%mill_id%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_grade" name="lab_grade" value="%grade%" readonly></td>' +
                '<td><input type="text" style="width:130px;border: 0px none;" id="lab_mill" name="lab_mill" value="%mill%" readonly></td>' +
                '<td><input type="text" id="comment" name="comment"></td>' +
                '<td><input type="text" id="cusomter2" name="customer2"></td>' +
                '<td><input type="text" id="mat_type" name="mat_type" value = "%mat_type%"></td>' +
                '<td><input type = "button" class="btn btn-default" value="Print" onclick="print_label_big()"></td></tr>';
    }
    var thickness = document.getElementById("thickness").value;
    var mill_id = document.getElementById("mill_id").value;
    var grade_field = document.getElementById("grade").value;
    var smpl_no = document.getElementById("smpl_no").value;
    var mill_name = document.getElementById("mill").value;
    mill_name = mill_name.split(' ');

    var mill, material_type, mat_type;
    if(mill_name[0] == ''){
        mill = "MILL"
    }else{
        mill = mill_name[0];
    }
    if(mill_id == ''){
     mill_id = 'N/A';
    }
    if(grade = ''){
        grade = 'N/A';
    }

    mat_type = grade_field.split("ID");
    mat_type = mat_type[0].split("GRADE");
    material_type = mat_type[0];
    material_type = material_type.replaceAll('COILS','');
    material_type = material_type.replaceAll('COIL','');
    material_type = material_type.replaceAll('SHEETS','');
    material_type = material_type.replaceAll('.','');

    var machine = document.getElementById("machine").value;

    //var customer2 = document.getElementById("customer2").value;

    var prod_date_check = document.getElementById("processing_date");
    var prod_date = document.getElementById("processing_date").value;
    prod_date = change_date_format(prod_date);
    if (grade_field.includes("GRADE")){
        grade = grade_field.split("GRADE").pop();
        grade = grade.slice(1);
    }
    else{
        grade = grade_field;
    }


    width = numbers_table.rows[rowId].cells[0].lastChild.value;
    output_length = numbers_table.rows[rowId].cells[1].lastChild.value;
    var lami_check = numbers_table.rows[rowId];
    lamination = numbers_table.rows[rowId].cells[2].lastElementChild.selectedOptions[0].innerHTML;
    packet_name = numbers_table.rows[rowId].cells[3].lastChild.value;
    packet_nos = numbers_table.rows[rowId].cells[4].lastChild.value;


    if(lamination == "No Lamination"){
        lami_type = " ";
    }else{
        lamination = lamination.split('-');
        lami_type = lamination[0].toUpperCase() + "LAMINATION";
    }

    newHTML = html.replace('%numbers%', packet_nos);
    newHTML = newHTML.replace('%grade%', grade);
    newHTML = newHTML.replace('%smpl_no%', smpl_no);
    newHTML = newHTML.replace('%customer%', customer);
    newHTML = newHTML.replace('%machine%', machine);
    newHTML = newHTML.replace('%mill_id%', mill_id);
    newHTML = newHTML.replace('%prod_date%', prod_date);
    newHTML = newHTML.replace('%mill%', mill);
    newHTML = newHTML.replace('%mat_type%', material_type);

    size = thickness + " X " + width + " X " + output_length;
    newHTML = newHTML.replace('%size%', size);
    newHTML = newHTML.replace('%packet_no%', packet_name);
    newHTML = newHTML.replace('%lamination%', lami_type);

    //var fg_table =
    id = document.getElementById('fg_table').rows.length;
    newHTML = newHTML.replace('%id%', id);


    document.getElementById('fg_table').insertAdjacentHTML('beforeend', newHTML);


    /*for(j=1;j<width_table.rows.length;j++){
        width = width_table.rows[j].cells[0].lastChild.value;
        width_name = width_table.rows[j].cells[1].lastChild.value;

        width_part_name = width_name + part_name;
        newNEWHTML = newHTML.replace('%coil_name%', width_part_name);

        newNEWHTML = newNEWHTML.replace('%coil_name%', width_part_name);
        newNEWHTML = newNEWHTML.replace('%id%', id);
        document.getElementById('fg_table').insertAdjacentHTML('beforeend', newNEWHTML);
        id = id +1;
    }*/


}



function honda_part_no(width,length){
    var part_no = "";
    var coating = "";
    var wt_per_sheet = "";

    size = width + ' x ' + length;

    if (!hondaSizesData) {
        console.error("Data not loaded yet");
        return ";;";
    }

    if (hondaSizesData[size]) {
        const part = hondaSizesData[size];
        return part.part_name + ";" + part.wt_per_sheet + ";" + part.coating;
    }else
        return (part_no + ";" + wt_per_sheet + ";" +coating);
    //return part_no;
}

//Fill label details new version. This will allow for all formats and sizes
function make_label_new(th){

    qc_name = document.getElementById("names_of_qc").value;
    if(!qc_name){
        window.alert("QC Name is not entered.");
        return; // Exit the function
    }

    var prod_date = document.getElementById("processing_date").value;
    if(prod_date == ""){
        window.alert("Date is not entered.");
        return; // Exit the function
    }
    var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var row_id = th.parentNode.id;
    var operation = document.getElementById("operation").value;
    var numbers_table = document.getElementById('numbers_pkts');

    // First step is to clear all old values in the Label table
    var label_table = document.getElementById('label_table');

    //if (label_table.style.display =='table-row') {
        //label_table.style.display = 'none';
        var inputs = label_table.getElementsByTagName('input');
        for (i = 0; i < inputs.length; i++) {
            inputs[i].value = "";
        }
    //}

    /*else {
        label_table.style.display = 'table-row';
    }*/

    // Get values for the fields one by one
    //Row 1
    var smpl_no = document.getElementById("smpl_no").value;

    prod_date = change_date_format(prod_date);
    var machine = document.getElementById("machine").value;
    var width = numbers_table.rows[rowId].cells[0].lastChild.value;
    var output_length = numbers_table.rows[rowId].cells[1].lastChild.value;
    var theory_wt = numbers_table.rows[rowId].cells[5].lastChild.value;

    if(operation.includes('Trap')){
        output_length = numbers_table.rows[rowId].cells[1].lastChild.value + ' - ' + numbers_table.rows[rowId].cells[2].lastChild.value;
    }

    var thickness = document.getElementById("thickness").value;
    var size = thickness + " X " + width + " X " + output_length;



    //Row 2
    var customer = document.getElementById("customer").value;
    customer = cust_name_for_label(customer);
    var mill_name = document.getElementById("mill").value;
    mill_name = mill_name.split(' ');
    var mill;
    if(mill_name[0] == ''){
        mill = "MILL"
    }else{
        mill = mill_name[0];
    }
    if(mill_id == ''){
     mill_id = 'N/A';
    }
    var mill_id = document.getElementById("mill_id").value;

    //Row 3
    var lamination = numbers_table.rows[rowId].cells[2].lastElementChild.selectedOptions[0].innerHTML;
    var packet_name = numbers_table.rows[rowId].cells[3].lastChild.value;
    var packet_nos = numbers_table.rows[rowId].cells[4].lastChild.value;
    if (customer.startsWith("HONDA") || customer.startsWith("TTSSI")){
        var honda_part_num = honda_part_no((width), (output_length));
        honda_part_num = honda_part_num.split(';');
        document.getElementById('lbl_part_no').value = honda_part_num[0];
        if(honda_part_num[1] != 0){
            document.getElementById('lbl_net_wt').value = Math.round(Number(honda_part_num[1]) * Number(numbers_table.rows[rowId].cells[4].lastChild.value));
        }
        document.getElementById('lbl_coating').value = honda_part_num[2];
    }

    var lami_type;

    var remarks = numbers_table.rows[rowId].cells[10].lastChild.value;
    var input_lami = document.getElementById('input_lami').value;


    if(lamination == "" || lamination == "No Lamination"){
        lami_type = " ";
        lamination = '';

    }else{
        lamination = lamination.split('-');
        lami_type = lamination[0].toUpperCase() + "LAMINATION";
        var top_lami_co = numbers_table.rows[rowId].cells[7].lastElementChild.selectedOptions[0].innerHTML;
        var bottom_lami_co = numbers_table.rows[rowId].cells[8].lastElementChild.selectedOptions[0].innerHTML;
        if(lami_type.includes('SINGLE SIDE')){
            if(top_lami_co == 'Select'){
                window.alert("Please Enter Lami Company");
                return;
            }else{
                remarks = remarks + "|TOPLAMI:" + top_lami_co + "|";
            }
        }
        if(lami_type.includes('DOUBLE SIDE')){
            if(top_lami_co == 'Select' || bottom_lami_co == 'Select'){
                window.alert("Please Enter Lami Company");
                return;
            }else{
                remarks = remarks + "|TOPLAMI:" + top_lami_co + "|BOTMLAMI:" + bottom_lami_co + "|" ;
            }
        }
    }

     if ((lamination === "No Lamination" || lamination === "") && input_lami.includes("Side")) {
          lamination = input_lami;
    }

    numbers_table.rows[rowId].cells[10].lastChild.value = remarks;

    //Row 4
    var grade_field = document.getElementById("grade").value;
    var grade_coating = "";
    //Grade. Check if grade exists
    /*if (grade_field.includes("GRADE")){
        grade = grade_field.split("GRADE").pop();
        grade_coating = grade.split(' ');
        grade=grade_coating[0];
        grade = grade.slice(1);
        grade = grade.replace('.','');

    }*/

    var material_type = '';
    var grade='';
    var coating='';
    var scams_no='';
    var incoming_date = (document.getElementById('incoming_date').value);
    incoming_date = incoming_date.split('/');
    var new_incoming_date = incoming_date[1] + '/' + incoming_date[0] + '/' + incoming_date[2];
    new_incoming_date = new Date(new_incoming_date);
    var check_date = new Date("04/25/2023");

    if (grade_field.length > 0){
         if(new_incoming_date < check_date){
            grade_field = grade_field.split(';');
            //Material Type
            /*var mat_type = grade_field.split("ID");

            mat_type = mat_type[0].split("GRADE");
            var material_type = mat_type[0];
            material_type = material_type.replaceAll('COIL','');
            material_type = material_type.replaceAll('SHEETS','');
            material_type = material_type.replaceAll('.','');*/
            material_type = grade_field[0].toUpperCase();
            material_type = material_type.replaceAll('COILS','');
            material_type = material_type.replaceAll('COIL','');
            material_type = material_type.replaceAll('SHEETS','');
            material_type = material_type.replaceAll('.','');
            material_type = material_type.replaceAll('MAT TYPE:','');

            for(i=1;i<grade_field.length;i++){
                grade_field[i] = (grade_field[i].toUpperCase());
                if((grade_field[i].toUpperCase()).includes("GRADE")){
                    grade = grade_field[i].split("GRADE").pop();
                    grade = grade.replaceAll(':','');
                    grade = grade.trim();
                }
                if((grade_field[i].toUpperCase()).includes("COATING")){
                    coating = grade_field[i].split("COATING").pop();
                    coating = coating.replaceAll(':','');
                    coating = coating.trim();
                }

                if((grade_field[i].toUpperCase()).includes("SCAMS NO")){
                    scams_no = grade_field[i].split("SCAMS NO").pop();
                    scams_no = scams_no.replaceAll(':','');
                    scams_no = scams_no.trim();
                }
            }
        }
        else{
            material_type = document.getElementById('mat_type').value;

            material_type = material_type.replaceAll('COILS','');
            material_type = material_type.replaceAll('COIL','');
            material_type = material_type.replaceAll('SHEETS','');
            material_type = material_type.replaceAll('.','');


            grade = document.getElementById('grade').value;
            scams_no = document.getElementById('scams_no').value;
            if(scams_no == 'None'){
                scams_no = '';
            }
            coating = document.getElementById('coating').value;
            if(coating == 'None'){
                coating = '';
            }
        }
    }
    else if(grade_field == ''){
        grade = 'N/A';
    }
    else{
        grade = grade_field;
    }

    //SCAMS No.
    /*var scams_no = "";
    var scams_no_field = grade_field.split('SCAMS NO');
    if(scams_no_field[1]){
        scams_no = scams_no_field[1].slice(1);
        scams_no = (scams_no.split(' '))[0];
        scams_no = scams_no.replace('.','');
    }*/
    var mat_status = numbers_table.rows[rowId].cells[6].lastElementChild.selectedOptions[0].innerHTML;


    // Populate the label_table with the values
    //Row 1
    document.getElementById('lbl_smpl_no').value = smpl_no;
    document.getElementById('lbl_prod_date').value = prod_date;
    document.getElementById('lbl_machine').value = machine;
    document.getElementById('lbl_size').value = size;

    //Row 2
    document.getElementById('lbl_customer').value = customer;
    //document.getElementById('lbl_prod_date').value = prod_date;
    document.getElementById('lbl_mill').value = mill;
    document.getElementById('lbl_mill_id').value = mill_id;

    //Row 3
    document.getElementById('lbl_numbers').value = packet_nos;
    document.getElementById('lbl_packet_name').value = packet_name;
    document.getElementById('lbl_lamination').value = lamination;
    //document.getElementById('lbl_size').value = size;

    //Row 4
    document.getElementById('lbl_grade').value = grade.trimEnd();
    document.getElementById('lbl_mat_type').value = material_type.trimEnd();
    document.getElementById('lbl_scams_no').value = scams_no.trimEnd();
    //document.getElementById('lbl_size').value = size;

    //If customer is TTSS grade, material type to be made read only
    var customer = document.getElementById("customer").value;
    if (customer.startsWith("TT STEEL SERVICE INDIA"))
    {
        document.getElementById('lbl_grade').readOnly = true;
        document.getElementById('lbl_mat_type').readOnly = true;
        //document.getElementById('lbl_scams_no').readOnly = true;
    }

    var tsl_no;
    //Row 5
    if(document.getElementById('lbl_customer').value == "TATA STEEL"){
        tsl_no = document.getElementById('lbl_smpl_no').value.slice(3);
        document.getElementById('lbl_batch_no').value = tsl_no + 'P';
    }
    document.getElementById('lbl_mat_status').value = mat_status;
    document.getElementById('lbl_qc_name').value = qc_name;
    document.getElementById('lbl_theory_wt').value = theory_wt;
    document.getElementById('lbl_rowId').value = rowId;



}


//Fill label details new version. This will allow for all formats and sizes
function make_label_trap_new(th){

    qc_name = document.getElementById("names_of_qc").value;
    if(!qc_name){
        window.alert("QC Name is not entered.");
        return; // Exit the function
    }

    var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var row_id = th.parentNode.id;
    var operation = document.getElementById("operation").value;
    var numbers_table = document.getElementById('numbers_pkts');

    // First step is to clear all old values in the Label table
    var label_table = document.getElementById('label_table');

    //if (label_table.style.display =='table-row') {
        //label_table.style.display = 'none';
        var inputs = label_table.getElementsByTagName('input');
        for (i = 0; i < inputs.length; i++) {
            inputs[i].value = "";
        }
    //}

    /*else {
        label_table.style.display = 'table-row';
    }*/

    // Get values for the fields one by one
    //Row 1
    var smpl_no = document.getElementById("smpl_no").value;
    var prod_date = document.getElementById("processing_date").value;
    prod_date = change_date_format(prod_date);
    var machine = document.getElementById("machine").value;
    var width = numbers_table.rows[rowId].cells[0].lastChild.value;
    var output_length = numbers_table.rows[rowId].cells[1].lastChild.value;
    if(operation.includes('Trap')){
        output_length = numbers_table.rows[rowId].cells[1].lastChild.value + ' - ' + numbers_table.rows[rowId].cells[2].lastChild.value;
    }

    var thickness = document.getElementById("thickness").value;
    var size = thickness + " X " + width + " X " + output_length;




    //Row 2
    var customer = document.getElementById("customer").value;
    customer = cust_name_for_label(customer);
    var mill_name = document.getElementById("mill").value;
    mill_name = mill_name.split(' ');
    var mill;
    if(mill_name[0] == ''){
        mill = "MILL"
    }else{
        mill = mill_name[0];
    }
    if(mill_id == ''){
     mill_id = 'N/A';
    }
    var mill_id = document.getElementById("mill_id").value;

    //Row 3
    var lamination = numbers_table.rows[rowId].cells[3].lastElementChild.selectedOptions[0].innerHTML;
    var packet_name = numbers_table.rows[rowId].cells[4].lastChild.value;
    var packet_nos = numbers_table.rows[rowId].cells[5].lastChild.value;
    if (customer.startsWith("HONDA") || customer.startsWith("TTSSI")){
        var honda_part_num = honda_part_no(Number(width), Number(output_length));
        honda_part_num = honda_part_num.split(';');
        document.getElementById('lbl_part_no').value = honda_part_num[0];
        if(honda_part_num[1] != 0){
            document.getElementById('lbl_net_wt').value = Math.round(Number(honda_part_num[1]) * Number(numbers_table.rows[rowId].cells[4].lastChild.value));
        }
        document.getElementById('lbl_coating').value = honda_part_num[2];
    }

    var lami_type;

    if(lamination == "No Lamination"){
        lami_type = " ";
    }else{
        lamination = lamination.split('-');
        lami_type = lamination[0].toUpperCase() + "LAMINATION";
    }

    //Row 4
    var grade_field = document.getElementById("grade").value;
    var grade_coating = "";
    //Grade. Check if grade exists
    /*if (grade_field.includes("GRADE")){
        grade = grade_field.split("GRADE").pop();
        grade_coating = grade.split(' ');
        grade=grade_coating[0];
        grade = grade.slice(1);
        grade = grade.replace('.','');

    }*/

    var material_type = '';
    var grade='';
    var coating='';
    var scams_no='';
    var incoming_date = (document.getElementById('incoming_date').value);
    incoming_date = incoming_date.split('/');
    var new_incoming_date = incoming_date[1] + '/' + incoming_date[0] + '/' + incoming_date[2];
    new_incoming_date = new Date(new_incoming_date);
    var check_date = new Date("04/25/2023");

    if (grade_field.length > 0){
         if(new_incoming_date < check_date){
            grade_field = grade_field.split(';');
            //Material Type
            /*var mat_type = grade_field.split("ID");

            mat_type = mat_type[0].split("GRADE");
            var material_type = mat_type[0];
            material_type = material_type.replaceAll('COIL','');
            material_type = material_type.replaceAll('SHEETS','');
            material_type = material_type.replaceAll('.','');*/
            material_type = grade_field[0].toUpperCase();
            material_type = material_type.replaceAll('COILS','');
            material_type = material_type.replaceAll('COIL','');
            material_type = material_type.replaceAll('SHEETS','');
            material_type = material_type.replaceAll('.','');
            material_type = material_type.replaceAll('MAT TYPE:','');

            for(i=1;i<grade_field.length;i++){
                grade_field[i] = (grade_field[i].toUpperCase());
                if((grade_field[i].toUpperCase()).includes("GRADE")){
                    grade = grade_field[i].split("GRADE").pop();
                    grade = grade.replaceAll(':','');
                    grade = grade.trim();
                }
                if((grade_field[i].toUpperCase()).includes("COATING")){
                    coating = grade_field[i].split("COATING").pop();
                    coating = coating.replaceAll(':','');
                    coating = coating.trim();
                }

                if((grade_field[i].toUpperCase()).includes("SCAMS NO")){
                    scams_no = grade_field[i].split("SCAMS NO").pop();
                    scams_no = scams_no.replaceAll(':','');
                    scams_no = scams_no.trim();
                }
            }
        }
        else{
            material_type = document.getElementById('mat_type').value;

            material_type = material_type.replaceAll('COILS','');
            material_type = material_type.replaceAll('COIL','');
            material_type = material_type.replaceAll('SHEETS','');
            material_type = material_type.replaceAll('.','');


            grade = document.getElementById('grade').value;
            scams_no = document.getElementById('scams_no').value;
            if(scams_no == 'None'){
                scams_no = '';
            }
            coating = document.getElementById('coating').value;
            if(coating == 'None'){
                coating = '';
            }
        }
    }
    else if(grade_field == ''){
        grade = 'N/A';
    }
    else{
        grade = grade_field;
    }

    //SCAMS No.
    /*var scams_no = "";
    var scams_no_field = grade_field.split('SCAMS NO');
    if(scams_no_field[1]){
        scams_no = scams_no_field[1].slice(1);
        scams_no = (scams_no.split(' '))[0];
        scams_no = scams_no.replace('.','');
    }*/
    var mat_status = numbers_table.rows[rowId].cells[7].lastElementChild.selectedOptions[0].innerHTML;


    // Populate the label_table with the values
    //Row 1
    document.getElementById('lbl_smpl_no').value = smpl_no;
    document.getElementById('lbl_prod_date').value = prod_date;
    document.getElementById('lbl_machine').value = machine;
    document.getElementById('lbl_size').value = size;

    //Row 2
    document.getElementById('lbl_customer').value = customer;
    //document.getElementById('lbl_prod_date').value = prod_date;
    document.getElementById('lbl_mill').value = mill;
    document.getElementById('lbl_mill_id').value = mill_id;

    //Row 3
    document.getElementById('lbl_numbers').value = packet_nos;
    document.getElementById('lbl_packet_name').value = packet_name;
    document.getElementById('lbl_lamination').value = lamination;
    //document.getElementById('lbl_size').value = size;

    //Row 4
    document.getElementById('lbl_grade').value = grade.trimEnd();
    document.getElementById('lbl_mat_type').value = material_type.trimEnd();
    document.getElementById('lbl_scams_no').value = scams_no.trimEnd();
    //document.getElementById('lbl_size').value = size;

    //If customer is TTSS grade, material type to be made read only
    var customer = document.getElementById("customer").value;
    if (customer.startsWith("TT STEEL SERVICE INDIA"))
    {
        document.getElementById('lbl_grade').readOnly = true;
        //document.getElementById('lbl_mat_type').readOnly = true;
        //document.getElementById('lbl_scams_no').readOnly = true;
    }

    var tsl_no;
    //Row 5
    if(document.getElementById('lbl_customer').value == "TATA STEEL"){
        tsl_no = document.getElementById('lbl_smpl_no').value.slice(3);
        document.getElementById('lbl_batch_no').value = tsl_no + 'P';
    }
    document.getElementById('lbl_mat_status').value = mat_status;
    document.getElementById('lbl_qc_name').value = qc_name;

}


////Fill label table for Reshearing
function make__part_label_reshearing(th){
    var rowId = parseInt(event.target.parentNode.parentNode.id);
              //this gives id of tr whose button was clicked
    var row_id = th.parentNode.id;

    var numbers_table = document.getElementById('numbers_pkts');
    //var parts_table = document.getElementById('part_tbl');
    var newHTML = '';
    var newNEWHTML = '';
    var id =1;
    var packet_nos,packet_name, output_length, width, width_part_name, size, prod_date, lamination, lami_type, grade;
    var html = '<tr id= %id%><td>%smpl_no%</td><td>%prod_date%</td><td>%customer%</td><td>%machine%</td><td>%size%</td><td>%numbers%</td><td>%packet_no%</td><td>%mill_id%</td><td>%grade%</td><td>%mill%</td><td><input type="text" id="comment" name="comment"></td><td><input type="text" id="mat_type" name="mat_type" value = "%mat_type%"></td><td><input type = "button" class="btn btn-default" value="Print" onclick="print_label_reshearing()"></td></tr>';

    // If customer is TSDPL; 2nd customer field has to be added
    var customer = document.getElementById("customer").value;
    customer = cust_name_for_label(customer);
    if (customer == "TSDPL"){
        html = '<tr id= %id%><td>%smpl_no%</td><td>%prod_date%</td><td>%customer%</td><td>%machine%</td><td>%size%</td><td>%numbers%</td><td>%packet_no%</td><td>%mill_id%</td><td>%grade%</td><td>%mill%</td><td><input type="text" id="comment" name="comment"></td><td><input type="text" id="cusomter2" name="customer2"></td><td><input type="text" id="mat_type" name="mat_type" value = "%mat_type%"></td><td><input type = "button" class="btn btn-default" value="Print" onclick="print_label_reshearing()"></td></tr>';
    }
    var thickness = document.getElementById("thickness").value;
    var mill_id = document.getElementById("mill_id").value;
    var grade_field = document.getElementById("grade").value;
    var smpl_no = document.getElementById("smpl_no").value;
    var mill_name = document.getElementById("mill").value;
    mill_name = mill_name.split(' ');

    var mill, material_type;
    if(mill_name[0] == ''){
        mill = "MILL"
    }else{
        mill = mill_name[0];
    }
    if(mill_id == ''){
     mill_id = 'N/A';
    }

    mat_type = grade_field.split("ID");

    mat_type = mat_type[0].split("GRADE");
    material_type = mat_type[0];
    material_type = material_type.replaceAll('COILS','');
    material_type = material_type.replaceAll('COIL','');
    material_type = material_type.replaceAll('SHEETS','');
    material_type = material_type.replaceAll('.','');

    var machine = document.getElementById("machine").value;

    //var customer2 = document.getElementById("customer2").value;

    var prod_date_check = document.getElementById("processing_date");
    var prod_date = document.getElementById("processing_date").value;
    prod_date = change_date_format(prod_date);
    if (grade_field.includes("GRADE")){
        grade = grade_field.split("GRADE").pop();
        grade = grade.slice(1);
    }
    else if(grade_field == ''){
        grade = 'N/A';
    }
    else{
        grade = grade_field;
    }


    width = numbers_table.rows[rowId].cells[0].lastChild.value;
    output_length = numbers_table.rows[rowId].cells[1].lastChild.value;
    var lami_check = numbers_table.rows[rowId];
    lamination = numbers_table.rows[rowId].cells[2].lastElementChild.selectedOptions[0].innerHTML;
    packet_name = numbers_table.rows[rowId].cells[3].lastChild.value;
    packet_nos = numbers_table.rows[rowId].cells[4].lastChild.value;


    if(lamination == "No Lamination"){
        lami_type = " ";
    }else{
        lamination = lamination.split('-');
        lami_type = lamination[0].toUpperCase() + "LAMINATION";
    }

    newHTML = html.replace('%numbers%', packet_nos);
    newHTML = newHTML.replace('%grade%', grade);
    newHTML = newHTML.replace('%smpl_no%', smpl_no);
    newHTML = newHTML.replace('%customer%', customer);
    newHTML = newHTML.replace('%machine%', machine);
    newHTML = newHTML.replace('%mill_id%', mill_id);
    newHTML = newHTML.replace('%prod_date%', prod_date);
    newHTML = newHTML.replace('%mill%', mill);
    newHTML = newHTML.replace('%mat_type%', material_type);

    size = thickness + " X " + width + " X " + output_length;
    newHTML = newHTML.replace('%size%', size);
    newHTML = newHTML.replace('%packet_no%', packet_name);
    newHTML = newHTML.replace('%lamination%', lami_type);

    //var fg_table =
    id = document.getElementById('fg_table').rows.length;
    newHTML = newHTML.replace('%id%', id);


    document.getElementById('fg_table').insertAdjacentHTML('beforeend', newHTML);


    /*for(j=1;j<width_table.rows.length;j++){
        width = width_table.rows[j].cells[0].lastChild.value;
        width_name = width_table.rows[j].cells[1].lastChild.value;

        width_part_name = width_name + part_name;
        newNEWHTML = newHTML.replace('%coil_name%', width_part_name);

        newNEWHTML = newNEWHTML.replace('%coil_name%', width_part_name);
        newNEWHTML = newNEWHTML.replace('%id%', id);
        document.getElementById('fg_table').insertAdjacentHTML('beforeend', newNEWHTML);
        id = id +1;
    }*/


}

// This function is to get the details for the sticker ready from the page
function make_label_slit(){
    var width_table = document.getElementById('numbers_pkts1');
    var parts_table = document.getElementById('part_tbl');
    var newHTML = '';
    var newNEWHTML = '';
    var id =1;
    var part_length,part_name, width, width_name, width_part_name, size, prod_date;
    var html = '<tr id= %id%><td>%smpl_no%</td><td>%prod_date%</td><td>%customer%</td><td>%machine%</td><td>%size%</td><td>%coil_length%</td><td>%coil_name%</td><td>%mill_id%</td><td>%grade%</td><td>%mill%</td><td><input type="text" id="comment" name="comment"></td><td><input type = "button" class="btn btn-default" value="Print" onclick="print_label()"></td></tr>'

    // If customer is TSDPL; 2nd customer field has to be added
    var customer = document.getElementById("customer").value;
    customer = cust_name_for_label(customer);
    if (customer == "TSDPL"){
        html = '<tr id= %id%><td>%smpl_no%</td><td>%prod_date%</td><td>%customer%</td><td>%machine%</td><td>%size%</td><td>%coil_length%</td><td>%coil_name%</td><td>%mill_id%</td><td>%grade%</td><td>%mill%</td><td><input type="text" id="comment" name="comment"></td><td><input type="text" id="customer2nd" name="customer2nd"></td><td><input type = "button" class="btn btn-default" value="Print" onclick="print_label()"></td></tr>'
    }
    var thickness = document.getElementById("thickness").value;
    var mill_id = document.getElementById("mill_id").value;
    var grade_field = document.getElementById("grade").value;
    var smpl_no = document.getElementById("smpl_no").value;
    var mill_name = document.getElementById("mill").value;
    mill_name = mill_name.split(' ');
    var mill = mill_name[0];


    //var customer2 = document.getElementById("customer2").value;

    var prod_date = document.getElementById("processing_date").value;
    prod_date = change_date_format(prod_date);
    if (grade_field.includes("GRADE")){
        grade = grade_field.split("GRADE").pop();
        grade = grade.slice(1);
    }
    else{
        grade = grade_field;
    }

    for(i=1;i<parts_table.rows.length;i++){
        part_length = parts_table.rows[i].cells[0].lastChild.value;
        part_name = parts_table.rows[i].cells[1].lastChild.value;
        newHTML = html.replace('%coil_length%', part_length);
        newHTML = newHTML.replace('%grade%', grade);
        newHTML = newHTML.replace('%smpl_no%', smpl_no);
        newHTML = newHTML.replace('%customer%', customer);
        newHTML = newHTML.replace('%machine%', "Slitting");
        newHTML = newHTML.replace('%mill_id%', mill_id);
        newHTML = newHTML.replace('%prod_date%', prod_date);

        for(j=1;j<width_table.rows.length;j++){
            width = width_table.rows[j].cells[0].lastChild.value;
            width_name = width_table.rows[j].cells[1].lastChild.value;
            size = thickness + " x " + width + " x Coil";
            width_part_name = width_name + part_name;
            newNEWHTML = newHTML.replace('%coil_name%', width_part_name);
            newNEWHTML = newNEWHTML.replace('%size%', size);
            newNEWHTML = newNEWHTML.replace('%coil_name%', width_part_name);
            newNEWHTML = newNEWHTML.replace('%id%', id);
            document.getElementById('fg_table').insertAdjacentHTML('beforeend', newNEWHTML);
            id = id +1;
        }

    }

}

function setting_done_change(){
    var setting_done_yes = document.getElementById("setting_done_yes").checked;
    var setting_done_no = document.getElementById("setting_done_no").checked;

    console.log(setting_done_yes);
    console.log(setting_done_no);

    if(setting_done_yes == true){
        document.getElementById("setting_date").value = "";
        document.getElementById("setting_date").readOnly = false;
        document.getElementById("setting_start_time").value = "";
        document.getElementById("setting_start_time").readOnly = false;
        document.getElementById("setting_end_time").value = "";
        document.getElementById("setting_end_time").readOnly = false;
        document.getElementById("setting_time").value = "";

    }
    if(setting_done_no == true){
        document.getElementById("setting_date").value = "2001-01-01";
        document.getElementById("setting_date").readOnly = true;
        document.getElementById("setting_start_time").value = "00:00";
        document.getElementById("setting_start_time").readOnly = true;
        document.getElementById("setting_end_time").value = "00:00";
        document.getElementById("setting_end_time").readOnly = true;
        document.getElementById("setting_time").value = "0";

    }

}

function check_slitter_numbers(tableID){
    var table = document.getElementById(tableID);
    var i, slitter_lst, slitter_lst_array, row, flag;
    var rowCount = table.rows.length;
    flag = 0;

    for (i=1; i< rowCount; i++){
        row = table.rows[i];
        slitter_lst = row.cells[1].lastElementChild.value;
        slitter_lst_array = slitter_lst.split(' ');
        for(j=0;j<slitter_lst_array.length;j++){
            if(Number(slitter_lst_array[j]) > 50){
                alert('Please check slitter numbers');
                //document.getElementById('slitter_number').focus();
                flag = 1;
            }
        }
    }
    if(flag == 1){ return false;}
    else {return true;}
}

function validateForm(){
// First step check for all the nulls and empty fields

    var total_processed_wt = document.getElementById('total_processed_wt').value;
    if (total_processed_wt == ""){
        alert('Processed weight is empty. Please check!');
        return false;
    }


    if(!validateLami()) return false;

    if(!validatePackedBy()) return false;

    if(!validatePacking()) return false;

    return true;

}

function check_theory_wt(){
    var theory_wt = parseFloat(document.getElementById('lbl_theory_wt').value);
    var net_wt = parseFloat(document.getElementById('lbl_net_wt').value);



    if(net_wt > 1.025 * theory_wt * 1000 || net_wt < 0.975 * theory_wt * 1000){
        window.alert('Please check Net Wt.');
        document.getElementById('lbl_net_wt').style.backgroundColor = 'red';
    }else{
        document.getElementById('lbl_net_wt').style.backgroundColor = 'transparent';
    }

}

function check_theory_wt_slit(){
    var net_wt_pos = 4;
    var theory_wt_pos = FG.theory;

    var rowId = parseInt(event.target.parentNode.parentNode.id);

    var fg_table = document.getElementById('fg_table');

    var net_wt = parseFloat(fg_table.rows[rowId].cells[net_wt_pos].lastChild.value);
    var theory_wt = parseFloat(fg_table.rows[rowId].cells[theory_wt_pos].lastChild.defaultValue);

    if(net_wt > 1.025 * theory_wt * 1000 || net_wt < 0.975 * theory_wt * 1000){
        window.alert('Please check Net Wt.');
        fg_table.rows[rowId].cells[net_wt_pos].lastChild.style.backgroundColor = 'red';
    }else{
        fg_table.rows[rowId].cells[net_wt_pos].lastChild.style.backgroundColor = 'transparent';
    }

}

var currentQcBtn = null;
var currentQcHidden = null;
var currentQcUnit = "sheet";

function openQcModal(btn) {
    // Work off the actual clicked row, not an id — ids get duplicated
    // whenever addRow() clones this <tr>, so lookups by id would only
    // ever find the FIRST row's elements.
    currentQcBtn = btn;
    currentQcHidden = btn.closest("tr").querySelector(".quality_issues_json");
    document.getElementById("qcModal").style.display = "block";

    // operation is already selected elsewhere on this page (CTL/Shearing/
    // Slitting/Narrow CTL) — reuse it to decide sheet vs. metre, matching
    // how position_unit is interpreted server-side.
    var operation = document.getElementById("operation").value; // adjust to your actual field id
    var isLengthBased = (operation === "Slitting" || operation === "Narrow CTL");
    document.getElementById("qc_position_label").innerText =
        isLengthBased ? "Start (Metres)" : "Start (Sheet #)";
    currentQcUnit = isLengthBased ? "metre" : "sheet";

    renderQcList();
}

function closeQcModal() {
    document.getElementById("qcModal").style.display = "none";
}

function saveQcIssue() {
    var start = parseFloat(document.getElementById("qc_defect_start").value);
    var end = parseFloat(document.getElementById("qc_defect_end").value);

    if (isNaN(start) || isNaN(end) || end < start) {
        alert("Enter a valid start and end (end must be >= start).");
        return;
    }

    var issues = JSON.parse(currentQcHidden.value || "[]");

    issues.push({
        issue_type_id: parseInt(document.getElementById("qc_issue_type").value),
        origin: document.getElementById("qc_origin").value,
        position_unit: currentQcUnit,
        defect_start: start,
        defect_end: end,
        remarks: document.getElementById("qc_remarks").value
    });

    currentQcHidden.value = JSON.stringify(issues);

    // flip the row's own button so it's visually obvious this packet has an issue
    currentQcBtn.value = "QC: " + issues.length + " issue(s)";

    renderQcList();
    refreshQcSummaryTable();


    // clear inputs for the next entry
    document.getElementById("qc_defect_start").value = "";
    document.getElementById("qc_defect_end").value = "";
    document.getElementById("qc_remarks").value = "";
}

function renderQcList() {
    var issues = JSON.parse(currentQcHidden.value || "[]");
    var html = "";
    issues.forEach(function (iss, idx) {
        html += (idx + 1) + ". type " + iss.issue_type_id + " / " + iss.origin +
                " / " + iss.position_unit + " " + iss.defect_start + "-" + iss.defect_end + "<br>";
    });
    document.getElementById("qc_issue_list_display").innerHTML = html;
}

//var qcIssueTypeNames = {{% for issue_type_id, issue_name in issue_types %}{{ issue_type_id }}: "{{ issue_name }}"{% if not loop.last %},{% endif %}{% endfor %}};


function refreshQcSummaryTable() {
        var table = document.getElementById("qc_summary_table");
    while (table.rows.length > 1) {        // keep the header row, clear the rest
        table.deleteRow(1);
    }

    document.querySelectorAll("#numbers_pkts tr").forEach(function (tr) {
        var hidden = tr.querySelector(".quality_issues_json");
        if (!hidden) return;               // header row has no hidden field

        var issues;
        try {
            issues = JSON.parse(hidden.value || "[]");
        } catch (e) {
            console.error("Bad quality_issues_json value:", hidden.value, e);
            return;                        // skip this row, keep going for the rest
        }

        var packetNameInput = tr.querySelector("[name='packet_name']");
        var packetName = packetNameInput ? packetNameInput.value : "";

        issues.forEach(function (iss, idx) {
            try {
                var row = table.insertRow(-1);
                row.insertCell(0).innerText = packetName;
                row.insertCell(1).innerText = qcIssueTypeNames[iss.issue_type_id] || iss.issue_type_id;
                row.insertCell(2).innerText = iss.origin;
                row.insertCell(3).innerText = iss.defect_start;
                row.insertCell(4).innerText = iss.defect_end;
                row.insertCell(5).innerText = iss.remarks || "";

                var removeBtn = document.createElement("input");
                removeBtn.type = "button";
                removeBtn.value = "Remove";
                removeBtn.className = "btn btn-sm btn-outline-danger";
                removeBtn.onclick = function () {
                    issues.splice(idx, 1);
                    hidden.value = JSON.stringify(issues);
                    refreshQcSummaryTable();   // rebuild so remaining indices stay correct
                };
                row.insertCell(6).appendChild(removeBtn);
            } catch (e) {
                console.error("Failed to render quality issue row:", iss, e);
            }
        });
    });

}

function getLamiState(last_row) {
  if (!last_row.querySelector('#lami_co_top')) return true;

  const lami_type = last_row.cells[2].lastElementChild.selectedOptions[0].innerHTML; // 'None' | 'Single Side' | 'Double Side'
  var top_lami_co = last_row.cells[7].lastElementChild.selectedOptions[0].innerHTML;
    var bottom_lami_co = last_row.cells[8].lastElementChild.selectedOptions[0].innerHTML;

  var valid = true;
  if (lami_type.includes('Single Side') && (top_lami_co == "Select")) valid = false;
  else if (lami_type.includes('Double Side') && ((top_lami_co == "Select") || (bottom_lami_co == "Select"))) valid = false;

  return valid;
}

function buildLamiTag() {
  const lami_type = document.getElementById('lamination').value;
  const top = document.getElementById('lami_co_top').value;
  const bot = document.getElementById('lami_co_bot').value;

  var remarks = '';
  if (lami_type.includes('Single Side') && top) remarks =  `|TOPLAMI:${top}|`;
  if (lami_type.includes('Double Side') && top && bot) remarks = `|TOPLAMI:${top}|BOTMLAMI:${bot}|`;


  // strip any old tag, then add the current one

  const base = remarksInput.value.replace(/\|(TOPLAMI|BOTMLAMI):[^|]*/g, '').replace(/^\|+|\|+$/g, '').trim();
  remarksInput.value = base + buildLamiTag();
}

function validateLami() {
  const rows = [...document.querySelectorAll('#numbers_pkts tr')]
    .filter(row => row.querySelector('#lamination'));   // skips header/footer rows

  const updates = [];

  // Pass 1: validate every row, change nothing yet
  for (let i = 0; i < rows.length; i++) {
    const row       = rows[i];
    const lamiType  = row.cells[2].lastElementChild.value;
    const topSel    = row.cells[7].lastElementChild;
    const botSel    = row.cells[8].lastElementChild;
    const remarksEl = row.cells[10].lastElementChild;

    const topName = topSel.value ? topSel.selectedOptions[0].textContent.trim() : '';
    const botName = botSel.value ? botSel.selectedOptions[0].textContent.trim() : '';

    let tag = '';
    if (lamiType.includes('Single Side')) {
      if (!topName) {
        alert(`Line ${i + 1}: please select the lamination company`);
        topSel.focus();
        return false;
      }
      tag = `|TOPLAMI:${topName}|`;
    } else if (lamiType.includes('Double Side')) {
      if (!topName || !botName) {
        alert(`Line ${i + 1}: please select both lamination companies`);
        (topName ? botSel : topSel).focus();
        return false;
      }
      tag = `|TOPLAMI:${topName}|BOTMLAMI:${botName}|`;
    }
    updates.push([remarksEl, tag]);
  }

  // Pass 2: all rows are valid, so write the tags (replacing any old ones)
  updates.forEach(([el, tag]) => {
    el.value = el.value.replace(/\|?(?:TOPLAMI|BOTMLAMI):[^|]*\|?/g, '').trim() + tag;
  });

  return true;
}






/* =====================================================================
   MERGED PACKETS + PACKING TYPE  (slitting)
   ---------------------------------------------------------------------
   fg_table keeps ONE row per coil (these go to processing_detail as before).
   Extra columns on each coil row:
     15 merge checkbox (not posted) | 16 lbl_pack_method | 17 lbl_pack_style
     18 lbl_eye | 19 lbl_merge_group (M1, M2.. or blank)
   merged_table holds ONE row per merged packet (m_* fields) -> current_stock.
   ===================================================================== */
var SLIT_LABEL_SIZE = 'big';   //label size field was removed from the page; change to 'small' if you print the small layout
var FG = {size:0, len:1, name:2, cust2:3, net:4, gross:5, lami:6, batch:7, topc:8, comm:9,
          status:10, lblfmt:11, print:12,
          chk:13, method:14, style:15, eye:16, group:17, theory:18};
var MG = {group:0, size:1, len:2, name:3, nos:4, cust2:5, net:6, gross:7, lami:8, batch:9, topc:10,
          comm:11, status:12, lblfmt:13, method:14, style:15, eye:16, print:17, unmerge:18, theory:19};
var merge_counter = 0;
var MAX_MERGE_COILS = 8;   //longer merged names make the sticker QR too dense to scan (QR holds the full packet name)

function fg_coil_rows(){
    return Array.prototype.slice.call(document.getElementById('fg_table').rows, 1);
}
function fg_val(row, pos){ return row.cells[pos].lastChild.value; }
function norm(s){ return (s || '').toString().trim().toUpperCase().replace(/\s+/g, ' '); }
function round3(n){ return Math.round(n * 1000) / 1000; }
function uniq_join(arr, sep){
    var out = [];
    arr.forEach(function(v){ v = (v || '').toString().trim(); if(v && out.indexOf(v) === -1) out.push(v); });
    return out.join(sep);
}
//"1.2 X 30 X Coil" -> {thk:'1.2', width:'30'}
function parse_fg_size(sz){
    var p = (sz || '').split(/\s*[xX]\s*/);
    return {thk: (p[0] || '').trim(), width: (p[1] || '').trim()};
}
function merged_row_by_group(g){
    var t = document.getElementById('merged_table');
    for(var i = 1; i < t.rows.length; i++){
        if(t.rows[i].cells[MG.group].lastChild.value === g) return t.rows[i];
    }
    return null;
}
function coils_in_group(g){
    return fg_coil_rows().filter(function(r){ return fg_val(r, FG.group) === g; });
}

function merge_selected_coils(){
    var rows = fg_coil_rows().filter(function(r){
        return r.cells[FG.chk] && r.cells[FG.chk].firstChild.checked;
    });
    if(rows.length < 2){
        alert('Tick at least two coils to merge.');
        return;
    }
    if(rows.length > MAX_MERGE_COILS){
        alert('A merged packet can have at most ' + MAX_MERGE_COILS + ' coils (you ticked ' + rows.length + '). Merge them in smaller packets.');
        return;
    }
    var errors = [];
    rows.forEach(function(r){
        if(fg_val(r, FG.group)) errors.push(fg_val(r, FG.name) + ' is already in ' + fg_val(r, FG.group) + '.');
    });
    if(errors.length){ alert(errors.join('\n')); return; }

    //Compatibility: thickness, width, 2nd customer, lamination, FG/WIP status must all match.
    //(Customer is the same by definition: all coils on this page come from one mother coil.)
    var first = rows[0];
    var f_size = parse_fg_size(fg_val(first, FG.size));
    rows.slice(1).forEach(function(r){
        var s = parse_fg_size(fg_val(r, FG.size));
        var nm = fg_val(r, FG.name);
        if(s.thk !== f_size.thk) errors.push(nm + ': thickness ' + s.thk + ' differs from ' + f_size.thk);
        if(s.width !== f_size.width) errors.push(nm + ': width ' + s.width + ' differs from ' + f_size.width);
        if(norm(fg_val(r, FG.cust2)) !== norm(fg_val(first, FG.cust2))) errors.push(nm + ': 2nd customer differs');
        if(norm(fg_val(r, FG.lami)) !== norm(fg_val(first, FG.lami))) errors.push(nm + ': lamination differs');
        if(norm(fg_val(r, FG.status)) !== norm(fg_val(first, FG.status))) errors.push(nm + ': FG/WIP status differs');
    });
    if(f_size.width === 'BAL') errors.push('Balance width coils cannot be merged until the width is known.');
    rows.forEach(function(r){ if(norm(fg_val(r, FG.status)) === 'WIP') errors.push(fg_val(r, FG.name) + ': WIP coils cannot be merged (only FG).'); });

    //Weights must be entered on every coil so that the totals are right
    var net = 0, gross = 0, theory = 0, gross_filled = 0, net_filled = 0;
    rows.forEach(function(r){
        var n = parseFloat(fg_val(r, FG.net));
        if(!isNaN(n) && n > 0){ net += n; net_filled++; }
        var g = parseFloat(fg_val(r, FG.gross));
        if(!isNaN(g) && g > 0){ gross += g; gross_filled++; }
        var t = parseFloat(r.cells[FG.theory].lastChild.value);
        if(!isNaN(t)) theory += t;
    });
    if(net_filled > 0 && net_filled < rows.length) errors.push('Net Wt is entered for some coils but not all. Fill all or none.');
    if(gross_filled > 0 && gross_filled < rows.length) errors.push('Gross Wt is entered for some coils but not all. Fill all or none.');
    if(errors.length){ alert('Cannot merge:\n\n' + errors.join('\n')); return; }

    merge_counter++;
    var group = 'M' + merge_counter;
    while(merged_row_by_group(group)){ merge_counter++; group = 'M' + merge_counter; }

    var names = rows.map(function(r){ return fg_val(r, FG.name); });
    var lens  = fg_val(rows[0], FG.len);    //first coil's length: only an approximate idea for the sticker
    var methods = uniq_join(rows.map(function(r){ return fg_val(r, FG.method); }), '|');
    var eyes    = uniq_join(rows.map(function(r){ return fg_val(r, FG.eye); }), '|');
    if(methods.indexOf('|') !== -1) methods = '';   //members disagree -> user must pick
    if(eyes.indexOf('|') !== -1) eyes = '';
    var mstyle = '';
    if(methods === 'No Packing') mstyle = 'NA';   //no HDPE -> pack style does not apply
    var topc = uniq_join(rows.map(function(r){ return fg_val(r, FG.topc); }), ' | ');

    var html = '<tr>' +
        '<td><input type="text" style="width:45px;border:0px none;" name="m_group" value="' + group + '" readonly></td>' +
        '<td><input type="text" style="width:130px;border:0px none;" name="m_size" value="' + fg_val(first, FG.size) + '" readonly></td>' +
        '<td><input type="text" style="width:80px;border:0px none;" name="m_coil_length" value="' + lens + '" readonly></td>' +
        '<td><input type="text" style="width:260px;" name="m_packet_name" value="' + names.join('+') + '" readonly></td>' +
        '<td><input type="number" style="width:60px;" name="m_numbers" value="' + rows.length + '" readonly></td>' +
        '<td><input type="text" style="width:130px;" name="m_second_customer" value="' + fg_val(first, FG.cust2).replace(/"/g, '&quot;') + '" readonly></td>' +
        '<td><input type="number" step="any" style="width:100px;" name="m_net_wt" value="' + (net_filled ? round3(net) : '') + '" readonly></td>' +
        '<td><input type="text" style="width:100px;" name="m_gross_wt" value="' + (gross_filled ? round3(gross) : '') + '" readonly></td>' +
        '<td><input type="text" style="width:130px;" name="m_lamination" value="' + fg_val(first, FG.lami).replace(/"/g, '&quot;') + '"></td>' +
        '<td><input type="text" style="width:130px;" name="m_batch_no" value="' + uniq_join(rows.map(function(r){ return fg_val(r, FG.batch); }), '/').replace(/"/g, '&quot;') + '"></td>' +
        '<td><input type="text" style="width:130px;" name="m_top_comment" value="' + topc.replace(/"/g, '&quot;') + '"></td>' +
        '<td><input type="text" style="width:130px;" name="m_comment" value="' + uniq_join(rows.map(function(r){ return fg_val(r, FG.comm); }), ', ').replace(/"/g, '&quot;') + '"></td>' +
        '<td><input type="text" style="width:50px;" name="m_mat_status" value="' + fg_val(first, FG.status) + '"></td>' +
        '<td><select name="m_format"><option value="SMPL">SMPL</option><option value="TTS">TTS</option><option value="HONDA">HONDA</option><option value="TSL">TSL</option></select></td>' +
        '<td><select name="m_pack_method" onchange="sync_pack_from_merged(this)"><option value="">Select</option><option value="Machine">Machine</option><option value="Manual">Manual</option><option value="No Packing">No Packing</option></select></td>' +
        '<td><select name="m_pack_style" title="Multiple = coils wrapped together, Single = each coil wrapped separately" onchange="sync_pack_from_merged(this)"><option value="">Select</option><option value="Multiple">Multiple</option><option value="Single">Single</option><option value="NA">N/A</option></select></td>' +
        '<td><select name="m_eye" onchange="sync_pack_from_merged(this)"><option value="">Select</option><option value="Eye Vertical + Pallet">Eye Vertical + Pallet</option><option value="Eye Vertical + Pallet + Separator">Eye Vertical + Pallet + Separator</option><option value="Eye Horizontal">Eye Horizontal</option><option value="Eye Horizontal + Pallet">Eye Horizontal + Pallet</option></select></td>' +
        '<td><input type="button" class="btn btn-default" value="Print" onclick="print_label_merged(this)"></td>' +
        '<td><input type="button" class="btn btn-default" value="Unmerge" onclick="unmerge_packet(this)"></td>' +
        '<td><input type="text" name="m_theory_wt" value="' + theory.toFixed(3) + '" style="width:70px;" readonly></td></tr>';

    var mt = document.getElementById('merged_table');
    mt.insertAdjacentHTML('beforeend', html);
    var mrow = mt.rows[mt.rows.length - 1];
    mrow.cells[MG.method].lastChild.value = methods;
    mrow.cells[MG.eye].lastChild.value = eyes;
    mrow.cells[MG.style].lastChild.value = mstyle;
    document.getElementById('merged_section').style.display = '';

    //Lock the member coils: they keep their own row (-> processing_detail) but belong to the group
    rows.forEach(function(r){
        r.cells[FG.group].lastChild.value = group;
        r.cells[FG.style].lastChild.value = mstyle;   //otherwise set from the merged packet's Pack Style
        r.cells[FG.net].lastChild.readOnly = true;
        r.cells[FG.gross].lastChild.readOnly = true;
        r.cells[FG.chk].firstChild.checked = false;
        r.cells[FG.chk].firstChild.disabled = true;
        r.cells[FG.method].lastChild.value = methods;
        r.cells[FG.eye].lastChild.value = eyes;
        r.style.backgroundColor = '#e6f2ff';
    });
}

function unmerge_packet(btn){
    var mrow = btn.parentNode.parentNode;
    var group = mrow.cells[MG.group].lastChild.value;
    coils_in_group(group).forEach(function(r){
        r.cells[FG.group].lastChild.value = '';
        r.cells[FG.style].lastChild.value = (fg_val(r, FG.method) === 'No Packing') ? 'NA' : 'Single';
        r.cells[FG.net].lastChild.readOnly = false;
        r.cells[FG.gross].lastChild.readOnly = false;
        r.cells[FG.chk].firstChild.disabled = false;
        r.style.backgroundColor = '';
    });
    mrow.parentNode.removeChild(mrow);
    var mt = document.getElementById('merged_table');
    if(mt.rows.length < 2) document.getElementById('merged_section').style.display = 'none';
}

//"No Packing" means no HDPE on the coil, so Pack Style does not apply (stored as NA).
//The eye / pallet choice still applies. Choosing any other method clears the NA so the operator has to pick.
function apply_no_packing_rules_coil(row, in_group){
    var style_el = row.cells[FG.style].lastChild;
    if(fg_val(row, FG.method) === 'No Packing'){
        style_el.value = 'NA';
    }else if(style_el.value === 'NA'){
        style_el.value = in_group ? '' : 'Single';
    }
}

//Packing changed on a coil row. If the coil is part of a merge, keep the whole packet consistent.
function sync_pack_from_coil(sel){
    var row = sel.parentNode.parentNode;
    var group = fg_val(row, FG.group);
    if(sel.name === 'lbl_pack_method') apply_no_packing_rules_coil(row, !!group);
    if(!group) return;
    var method = fg_val(row, FG.method), eye = fg_val(row, FG.eye), style = fg_val(row, FG.style);
    coils_in_group(group).forEach(function(r){
        r.cells[FG.method].lastChild.value = method;
        r.cells[FG.eye].lastChild.value = eye;
        r.cells[FG.style].lastChild.value = style;
    });
    var mrow = merged_row_by_group(group);
    if(mrow){
        mrow.cells[MG.method].lastChild.value = method;
        mrow.cells[MG.eye].lastChild.value = eye;
        mrow.cells[MG.style].lastChild.value = style;
    }
}

//Packing changed on the merged packet row -> copy to every coil in the packet
function sync_pack_from_merged(sel){
    var mrow = sel.parentNode.parentNode;
    var group = mrow.cells[MG.group].lastChild.value;
    var style_el = mrow.cells[MG.style].lastChild;
    if(sel.name === 'm_pack_method'){
        if(sel.value === 'No Packing') style_el.value = 'NA';
        else if(style_el.value === 'NA') style_el.value = '';
    }
    var method = mrow.cells[MG.method].lastChild.value, eye = mrow.cells[MG.eye].lastChild.value, style = style_el.value;
    coils_in_group(group).forEach(function(r){
        r.cells[FG.method].lastChild.value = method;
        r.cells[FG.eye].lastChild.value = eye;
        r.cells[FG.style].lastChild.value = style;
    });
}

//Same sticker payload as print_label_slit_new(), but fed from the merged packet row
function print_label_merged(btn){
    var mrow = btn.parentNode.parentNode;
    var v = function(pos){ return mrow.cells[pos].lastChild.value; };

    var data = "";
    data += document.getElementById('lbl_smpl_no').value + '&';
    data += document.getElementById('lbl_prod_date').value + '&';
    data += document.getElementById('lbl_customer').value + '&';
    data += document.getElementById('lbl_machine').value + '&';
    data += v(MG.size) + '&';
    data += v(MG.len) + '&';               //first coil's length (approximate), same position as on single-coil stickers
    data += v(MG.name) + '&';
    data += v(MG.lami) + '&';
    data += document.getElementById('lbl_mill_id').value + '&';
    data += document.getElementById('lbl_grade').value + '&';
    data += document.getElementById('lbl_mill').value + '&';
    data += v(MG.comm) + '&';
    data += v(MG.cust2) + '&';
    data += document.getElementById('lbl_mat_type').value + '&';
    data += document.getElementById('lbl_scams_no').value + '&';
    data += '&' + '&';                     //coating, part_no
    data += v(MG.batch) + '&';
    data += v(MG.net) + '&';
    data += v(MG.gross) + '&';
    data += v(MG.topc) + '&';
    data += SLIT_LABEL_SIZE + '&';
    data += v(MG.status) + '&';
    data += document.getElementById('lbl_qc_name').value + '&';
    data += v(MG.nos);                     //24th field: number of coils, shown in the size line

    var sticker_text = data.replaceAll('&', ';;');
    if(v(MG.lblfmt) == "TSL"){
        window.open('print_label_tsl?' + data);
    }else{
        window.open('print_label?' + data);
    }

    fetch('/process_data', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({fieldName: sticker_text})
    })
    .then(function(response){ return response.json(); })
    .then(function(d){ console.log('Success:', d); })
    .catch(function(error){ console.error('Error:', error); });

    //List the individual coil names (not the combined name) so a packet name cannot be reused
    coils_in_group(v(MG.group)).forEach(function(r){
        add_net_wt_row(fg_val(r, FG.name), fg_val(r, FG.net), fg_val(r, FG.cust2));
    });
}

//Method and eye option must be chosen. For a merged packet the style (Single / Multiple) must be too,
//unless the method is No Packing (no HDPE, so style does not apply).
function packing_ok(method, eye, style, need_style){
    if(!method || !eye) return false;
    if(need_style && method !== 'No Packing' && (!style || style === 'NA')) return false;
    return true;
}

//A single coil may have NO packing yet (method and eye both blank): it stays "Packing Pending" and cannot be
//dispatched until packing is entered. Half-filled packing is not accepted. Merged packets need complete packing.
function coil_has_packing(row){
    return !!(fg_val(row, FG.method) || fg_val(row, FG.eye));
}

//"Apply to all": copies Pack Method / Pack Style / Eye Vertical from the first single coil that has complete packing
//to every single coil that has NO packing yet. Coils that already have any packing, WIP coils (locked) and coils
//in a merged packet are never touched, so nothing the operator already entered can be overwritten.
function apply_packing_to_all(){
    var wip = function(r){ return (typeof is_wip_row === 'function') && is_wip_row(r); };
    var rows = fg_coil_rows().filter(function(r){ return !wip(r) && !fg_val(r, FG.group); });
    var src = null;
    for(var i = 0; i < rows.length; i++){
        if(fg_val(rows[i], FG.method) && fg_val(rows[i], FG.eye)){ src = rows[i]; break; }
    }
    if(!src){
        alert('Enter Pack Method and Eye Vertical on one coil first, then click Apply to all.');
        return;
    }
    var method = fg_val(src, FG.method), style = fg_val(src, FG.style), eye = fg_val(src, FG.eye);
    var n = 0;
    rows.forEach(function(r){
        if(r === src || coil_has_packing(r)) return;
        r.cells[FG.method].lastChild.value = method;
        r.cells[FG.eye].lastChild.value = eye;
        r.cells[FG.style].lastChild.value = style;
        apply_no_packing_rules_coil(r, false);
        n++;
    });
    if(!n) alert('No coils without packing to fill.');
}

function validatePacking(){
    var rows = fg_coil_rows();
    for(var i = 0; i < rows.length; i++){
        if(is_wip_row(rows[i])) continue;      //WIP coils are not packed
        var g = fg_val(rows[i], FG.group);
        if(!g && !coil_has_packing(rows[i])) continue;      //packing to be entered later
        if(!packing_ok(fg_val(rows[i], FG.method), fg_val(rows[i], FG.eye), '', false)){
            alert('Select both Pack Method and Eye Vertical option for packet ' + fg_val(rows[i], FG.name) + ', or leave both empty to enter packing later.');
            return false;
        }
        if(g){
            if(!merged_row_by_group(g) || coils_in_group(g).length < 2){
                alert('Merge group ' + g + ' is incomplete. Unmerge and merge again.');
                return false;
            }
        }
    }
    var mt = document.getElementById('merged_table');
    for(var j = 1; j < mt.rows.length; j++){
        var mr = mt.rows[j];
        if(!packing_ok(mr.cells[MG.method].lastChild.value, mr.cells[MG.eye].lastChild.value, mr.cells[MG.style].lastChild.value, true)){
            alert('Select Pack Method, Pack Style (Single / Multiple) and Eye Vertical option for merged packet ' + mr.cells[MG.name].lastChild.value + '.');
            return false;
        }
    }
    return true;
}

//True when any packing has been entered (so Packed By is needed)
function any_packing_entered(){
    var rows = fg_coil_rows();
    for(var i = 0; i < rows.length; i++){
        if(is_wip_row(rows[i])) continue;      //WIP coils are not packed
        if(coil_has_packing(rows[i])) return true;
    }
    return document.getElementById('merged_table').rows.length > 1;
}

//Packed By is required once packing has been entered, but not when packing is left for later
function validatePackedBy(){
    var el = document.getElementById('packed_by');
    if(el && el.value.trim() === '' && any_packing_entered()){
        alert('Enter who packed the coils (Packed By), because packing has been entered.');
        el.focus();
        return false;
    }
    return true;
}

function is_wip_row(row){
    return fg_val(row, FG.status).trim().toUpperCase() === 'WIP';
}

//WIP coils are not packed and get no sticker, so the whole row is locked. Inputs are made read-only (not
//disabled) and selects are made unclickable, because disabled fields are not posted and the per-row
//lists the server reads would go out of step.
function apply_wip_lock(row){
    var wip = is_wip_row(row);
    var locked = row.dataset.wipLocked === '1';
    if(wip === locked) return;
    var inputs = row.querySelectorAll('input[type=text], input[type=number]');
    var selects = row.querySelectorAll('select');
    var chk = row.cells[FG.chk].firstChild, btn = row.cells[FG.print].lastChild;
    if(wip){
        Array.prototype.forEach.call(inputs, function(el){ el.dataset.prevRo = el.readOnly ? '1' : '0'; el.readOnly = true; });
        Array.prototype.forEach.call(selects, function(el){ el.style.pointerEvents = 'none'; el.tabIndex = -1; });
        row.cells[FG.method].lastChild.value = '';
        row.cells[FG.eye].lastChild.value = '';
        row.cells[FG.style].lastChild.value = '';
        chk.checked = false; chk.disabled = true; btn.disabled = true;
        row.style.backgroundColor = '#eeeeee'; row.style.color = '#888888';
        row.dataset.wipLocked = '1';
    }else{
        Array.prototype.forEach.call(inputs, function(el){ el.readOnly = (el.dataset.prevRo === '1'); });
        Array.prototype.forEach.call(selects, function(el){ el.style.pointerEvents = ''; el.tabIndex = 0; });
        row.cells[FG.style].lastChild.value = 'Single';
        chk.disabled = false; btn.disabled = false;
        row.style.backgroundColor = ''; row.style.color = '';
        row.dataset.wipLocked = '0';
    }
}

//Packet-name list under the label table: one row per packet (a reprint updates the row instead of adding another)
function add_net_wt_row(name, net, cust2){
    var t = document.getElementById('net_wt_table');
    for(var i = 0; i < t.rows.length; i++){
        if(t.rows[i].cells.length && t.rows[i].cells[0].textContent === name){
            t.rows[i].cells[1].textContent = net;
            t.rows[i].cells[2].textContent = cust2;
            return;
        }
    }
    t.insertAdjacentHTML('beforeend', '<tr><td>' + name + '</td><td>' + net + '</td><td>' + cust2 + '</td></tr>');
}