"""Check the actual static release against its public Draft 7 contracts."""
import json
from pathlib import Path
from jsonschema import Draft7Validator

base = Path('dist/governance/v1')
for name in ('manifest', 'catalog'):
    schema = json.loads((base / (name + '.schema.json')).read_text())
    instance = json.loads((base / (name + '.json')).read_text())
    Draft7Validator.check_schema(schema)
    validator = Draft7Validator(schema)
    validator.validate(instance)
    invalid = dict(instance, schemaVersion=2)
    if validator.is_valid(invalid):
        raise ValueError('Unsupported schema version accepted')
    if name == 'catalog':
        del instance['components'][0]['examples'][0]['variants'][0]['id']
    else:
        del instance['mount']['returns']
    if validator.is_valid(instance):
        raise ValueError('Missing field accepted')
    print(name, 'OK')
