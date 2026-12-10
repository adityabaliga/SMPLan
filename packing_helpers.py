# ---------------------------------------------------------------------------------------------
# packing_helpers.py  -  packing + merged-packet logic shared by
#   * submit_slitting_processing   (processing page)
#   * merge_packets routes         (Merge Packets page)
#
# Rules
#   * A coil's packing is entered on the processing page OR later on the Merge Packets page.
#   * Coils whose packing is not entered are stored as status 'Packing Pending' (not 'FG'), so every screen
#     that lists FG stock (dispatch, stock reports) leaves them out. They become 'FG' only when packing is saved.
#   * WIP coils never have packing.
#   * Merged packets always need complete packing and 2 to MAX_MERGE_COILS coils.
#   * Packing is stored as ONE text column:  material|Pack Method|Pack Style|Eye option
#       e.g.  HDPE|Machine|Single|Eye Vertical + Pallet      None|No Packing|NA|Eye Horizontal
# ---------------------------------------------------------------------------------------------
from decimal import Decimal

PENDING = 'FG - Packing Pending'
PACK_METHODS = ('Machine', 'Manual', 'No Packing')
EYE_OPTIONS = ('Eye Vertical + Pallet', 'Eye Vertical + Pallet + Separator',
               'Eye Horizontal', 'Eye Horizontal + Pallet')
MAX_MERGE_COILS = 8


def build_coil_packing(method, style, eye):
    """'HDPE|Machine|Single|Eye Vertical + Pallet'. Material is None when there is no packing."""
    if method not in PACK_METHODS:
        raise ValueError("Unknown pack method: " + repr(method))
    if eye not in EYE_OPTIONS:
        raise ValueError("Unknown eye option: " + repr(eye))
    if method == 'No Packing':
        return 'None|No Packing|NA|' + eye
    if style not in ('Single', 'Multiple'):
        raise ValueError("Unknown pack style: " + repr(style))
    return 'HDPE|' + method + '|' + style + '|' + eye


def wip_packet_names(width_name_lst, fg_yes_no_lst, part_name_lst):
    """Packet names that are WIP. WIP is decided per width, packet name = part name + width name."""
    return {part + width
            for width, fg in zip(width_name_lst, fg_yes_no_lst) if fg != 'FG'
            for part in part_name_lst}


class PackingForm:
    """What the processing page posted about packing."""
    def __init__(self):
        self.packing_by_packet = {}     # packet name -> (packing string or None = not packed yet, merge group or '')
        self.merged_packets = {}        # group -> {'name', 'net_wt', 'packing'}
        self.net_by_packet = {}         # packet name -> Decimal
        self.packed_by = ''


def parse_packing_form(form, wip_names):
    """Reads and validates the packing fields of the processing page. Raises ValueError with a message."""
    names = form.getlist('lbl_packet_name')
    nets = form.getlist('lbl_net_wt')
    methods = form.getlist('lbl_pack_method')
    styles = form.getlist('lbl_pack_style')
    eyes = form.getlist('lbl_eye')
    groups = form.getlist('lbl_merge_group')
    m_group = form.getlist('m_group')
    m_name = form.getlist('m_packet_name')
    m_net = form.getlist('m_net_wt')
    m_method = form.getlist('m_pack_method')
    m_style = form.getlist('m_pack_style')
    m_eye = form.getlist('m_eye')

    n = len(names)
    if any(len(l) != n for l in (nets, methods, styles, eyes, groups)) \
            or any(len(l) != len(m_group) for l in (m_name, m_net, m_method, m_style, m_eye)):
        raise ValueError("Packing fields out of sync. Reload the page and try again.")

    pack = PackingForm()
    for i, name in enumerate(names):
        pack.net_by_packet[name] = Decimal(nets[i] or 0)
        if name in wip_names:
            continue                                        # WIP: no packing
        if groups[i]:
            pack.packing_by_packet[name] = (build_coil_packing(methods[i], styles[i], eyes[i]), groups[i])
        elif not methods[i] and not eyes[i]:
            pack.packing_by_packet[name] = (None, '')       # packing to be entered later
        else:
            pack.packing_by_packet[name] = (build_coil_packing(methods[i], styles[i], eyes[i]), '')
    for g, nm, nw, me, st, ey in zip(m_group, m_name, m_net, m_method, m_style, m_eye):
        pack.merged_packets[g] = {'name': nm, 'net_wt': Decimal(nw or 0), 'packing': build_coil_packing(me, st, ey)}

    pack.packed_by = (form.get('packed_by') or '').strip()
    if any(pk for pk, _g in pack.packing_by_packet.values()) and not pack.packed_by:
        raise ValueError("Enter Packed By, because packing has been entered.")
    return pack


def stock_status(fg_yes_no, packet_name, pack):
    """Status for the current_stock row of an output coil: FG only when its packing is entered."""
    if fg_yes_no != 'FG':
        return fg_yes_no                                    # WIP stays WIP
    entry = pack.packing_by_packet.get(packet_name)
    return 'FG' if (entry and entry[0]) else PENDING


def save_packing_and_merges(cursor, processing_id, pack):
    """Call after the output coils of this processing have been inserted into current_stock.
    Writes packing, replaces merged coils by one merged stock row, stores Packed By."""
    member_names = {}
    for pname, (_pk, grp) in pack.packing_by_packet.items():
        if grp:
            member_names.setdefault(grp, []).append(pname)
    if set(member_names) != set(pack.merged_packets):
        raise ValueError("Merge groups do not match the merged packets")

    for pname, (pk, grp) in pack.packing_by_packet.items():
        if pk is None:
            continue                                        # not packed yet: stays Packing Pending
        merged_name = None
        if grp:
            if pk != pack.merged_packets[grp]['packing']:
                raise ValueError("Packing of " + pname + " differs from its merged packet")
            merged_name = '+'.join(member_names[grp])
        cursor.execute("update processing_detail set packing = %s, merged_packet_name = %s, packed_by = %s "
                       "where processing_id = %s and packet_name = %s",
                       (pk, merged_name, pack.packed_by or None, processing_id, pname))
        if not grp:
            cursor.execute("update current_stock set packing = %s "
                           "where processing_id = %s and packet_name = %s and status = 'FG'",
                           (pk, processing_id, pname))

    for grp, m in pack.merged_packets.items():
        members = member_names[grp]
        merged_name = '+'.join(members)
        if len(members) < 2 or len(members) > MAX_MERGE_COILS:
            raise ValueError("Merge " + merged_name + ": needs 2 to " + str(MAX_MERGE_COILS) + " coils")
        if m['name'] != merged_name:
            raise ValueError("Merged packet name mismatch: " + m['name'] + " vs " + merged_name)
        cursor.execute(
            "select cs_id, weight, numbers, width, length, length2, lami, second_customer, customer, "
            "thickness, grade, unit, date, status, smpl_no from current_stock "
            "where processing_id = %s and packet_name = any(%s) and status = 'FG' for update",
            (processing_id, members))
        rows = cursor.fetchall()
        if len(rows) != len(members):
            raise ValueError("Merge " + merged_name + ": expected " + str(len(members)) +
                             " stock rows, found " + str(len(rows)))
        if len({(r[3], r[6] or '', (r[7] or '').strip().upper()) for r in rows}) != 1:
            raise ValueError("Merge " + merged_name + ": width, lamination or 2nd customer differ")
        if abs(sum(pack.net_by_packet[x] for x in members) - m['net_wt']) > Decimal('0.001'):
            raise ValueError("Merge " + merged_name + ": net weight does not match the coils")
        tot_wt = round(sum(Decimal(r[1]) for r in rows), 3)
        tot_nos = sum(Decimal(r[2]) for r in rows)
        f = rows[0]
        cursor.execute("delete from current_stock where cs_id = any(%s)", ([r[0] for r in rows],))
        cursor.execute(
            "insert into current_stock (smpl_no, weight, numbers, width, length, status, customer, thickness, "
            "grade, unit, packet_name, length2, date, processing_id, second_customer, net_wt, lami, packing) "
            "values (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)",
            (f[14], tot_wt, tot_nos, f[3], f[4], 'FG', f[8], f[9], f[10], f[11],
             merged_name, f[5], f[12], processing_id, f[7], m['net_wt'], f[6], m['packing']))