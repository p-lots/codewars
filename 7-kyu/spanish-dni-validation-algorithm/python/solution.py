import re

def is_valid_dni(dni: str) -> bool:
    valid_dni_letters = 'TRWAGMYFPDXBNJZSQVHLCKE'
    valid_dni_pattern = re.compile(fr'^\d{{8}}[{valid_dni_letters}]$')
    if not valid_dni_pattern.fullmatch(dni):
        return False
    last_dni_letter = dni[-1]
    dni_int = int(dni[:-1])
    if last_dni_letter != valid_dni_letters[dni_int % 23]:
        return False
    return True
