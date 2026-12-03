import re

def player_manager(players):
    if not players:
        return []
    players_split = players.split(', ')
    contacts = []
    prev_contact = {}
    for item in players_split:
        number_match = re.fullmatch(r'\d+', item)
        if number_match:
            prev_contact['contact'] = int(item)
        else:
            prev_contact['player'] = item
        if 'contact' in prev_contact.keys() and 'player' in prev_contact.keys():
            contacts.append(prev_contact)
            prev_contact = {}
    return contacts