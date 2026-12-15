def ship_of_theseus(ship):
    if len(ship) < 2:
        return True
    if any(len(a) != len(b) for a, b in zip(ship, ship[1:])):
        return False
    diffs = []
    for row_a, row_b in zip(ship, ship[1:]):
        row_diffs = sum(a_elem != b_elem for a_elem, b_elem in zip(row_a, row_b))
        diffs.append(row_diffs)
    return all(a == b and a == 1 for a, b in zip(diffs, diffs[1:])) if len(diffs) > 1 else diffs[0] == 1
