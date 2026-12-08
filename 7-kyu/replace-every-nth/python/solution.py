def replace_nth(text, n, old_value, new_value):
    if n < 1 or text.count(old_value) < n:
        return text
    new_text = text[:]
    ch_count = 0
    for idx, ch in enumerate(new_text):
        if ch == old_value:
            ch_count += 1
            if ch_count >= n and ch_count % n == 0:
                new_text = new_text[:idx] + new_value + new_text[idx + 1:]
    return new_text