def reverse_fun(strng: str) -> str:
    if len(strng) == 1:
        return strng
    backwards = strng[::-1]
    return backwards[0] + reverse_fun(backwards[1:])
