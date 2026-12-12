/* =====================================================================
   merge_packets.js  -  standalone "Merge Packets" page (slitting)
   ---------------------------------------------------------------------
   Built from processing.js so the merge, packing and sticker behaviour is
   the same as on the processing page. Keep the two in step if you change
   column order: FG / MG below are the column positions of the two tables.
   ===================================================================== */

function change_date_format(date){
    var ddmmyyyy;
    date= date.split('-');
    ddmmyyyy = date[2] + '/' + date[1] + '/' + date[0];
    return ddmmyyyy;
}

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

function print_label_slit_new(){
    if(!prepare_label_header()) return;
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
    if(fg_table.rows[rowId].cells[label_format_pos].lastChild.value == "TSL"){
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
    if(!prepare_label_header()) return;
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

//===========================================================================
//Merge page specific code
//===========================================================================

//Coil row (same cells, ids and order as the processing page). Values are filled in with add_coil_row().
var ROW_HTML = '<tr id= %id%>' +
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

//Fills the lbl_* header fields used by the stickers (same logic as the processing page).
function set_label_header(prod_date, qc_name){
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

}

function prepare_label_header(){
    var qc_name = document.getElementById('names_of_qc').value.trim();
    if(!qc_name){
        window.alert('QC Name is not entered.');
        return false;
    }
    var prod_date = document.getElementById('processing_date').value;
    if(prod_date == ''){
        window.alert('Date is not entered.');
        return false;
    }
    set_label_header(prod_date, qc_name);
    return true;
}

//One row per coil that the server found for this SMPL. Text values are set through the DOM, not string
//concatenation, so quotes in a customer name cannot break the row.
function add_coil_row(tbl, c, id, thickness){
    var html = ROW_HTML.replace('%id%', id).replace(/%[a-z_]+%/g, '');
    tbl.insertAdjacentHTML('beforeend', html);
    var row = tbl.rows[tbl.rows.length - 1];
    var set = function(pos, v){ row.cells[pos].lastChild.value = v; };

    set(FG.size, thickness + ' X ' + c.width + ' X Coil');
    set(FG.len, c.length);
    set(FG.name, c.packet_name);
    set(FG.cust2, c.second_customer);
    set(FG.net, c.net_wt);
    set(FG.lami, c.lami);
    set(FG.status, 'FG');
    set(FG.theory, c.weight);
    row.cells[FG.theory].lastChild.defaultValue = c.weight;     //check_theory_wt_slit() reads defaultValue

    //the stock row this coil is, so the server updates exactly that row
    var hid = document.createElement('input');
    hid.type = 'hidden'; hid.name = 'lbl_cs_id'; hid.value = c.cs_id;
    row.cells[FG.name].insertBefore(hid, row.cells[FG.name].firstChild);

    //packing already saved for this coil
    if(c.method){
        set(FG.method, c.method);
        set(FG.style, c.method === 'No Packing' ? 'NA' : (c.style || 'Single'));
    }
    if(c.eye) set(FG.eye, c.eye);

    //what identifies the coil must not be edited here
    [FG.size, FG.name, FG.lami, FG.status, FG.theory].forEach(function(pos){ row.cells[pos].lastChild.readOnly = true; });
}

function init_merge_page(){
    var tbl = document.getElementById('fg_table');
    var thickness = document.getElementById('thickness').value;
    (window.COILS || []).forEach(function(c, i){ add_coil_row(tbl, c, i + 1, thickness); });
}

function validateMergeForm(){
    if(fg_coil_rows().length === 0){
        alert('There are no coils to save.');
        return false;
    }
    if(!any_packing_entered()){
        alert('Enter packing for at least one coil before saving.');
        return false;
    }
    if(!validatePackedBy()) return false;
    return validatePacking();
}