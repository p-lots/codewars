def rounders(value):
    value_lst = [int(d) for d in reversed(str(value))]
    carry = False
    rounded = []
    for idx, digit in enumerate(value_lst):
        if idx != len(value_lst) - 1:
            if digit + int(carry) >= 5:
                carry = True
            else:
                carry = False
            rounded.append(0)
        else:
            rounded.append(digit + int(carry))
    return int(''.join(str(d) for d in reversed(rounded)))
