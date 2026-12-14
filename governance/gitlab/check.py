"""Check the blocking jobs and artifact contract without executing arbitrary YAML."""
from pathlib import Path
import subprocess
import yaml

template = yaml.safe_load(Path('governance/gitlab/consumer.yml').read_text())
build = template['nexus-consumer-build']
audit = template['nexus-consumer-audit']
for job in (build, audit):
    if job['allow_failure'] is not False or 'merge_request_event' not in job['rules'][0]['if']:
        raise ValueError('A execução precisa ser obrigatória em merge requests.')
    if any(rule.get('when', 'on_success') != 'on_success' or rule.get('allow_failure') for rule in job['rules']):
        raise ValueError('Regra permite ignorar a verificação.')
    for script in job['script']:
        subprocess.run(['sh', '-n'], input=script, text=True, check=True)

if audit['needs'] != [{'job': 'nexus-consumer-build', 'artifacts': True}]:
    raise ValueError('Build ausente na auditoria.')
if audit['artifacts']['when'] != 'always' or set(audit['artifacts']['paths']) != {
    'nexus-report/audit.' + ext for ext in ('html', 'json', 'md')
}:
    raise ValueError('Relatórios incompletos.')
script = audit['script'][-1].strip()
if 'pin=564b393b6639c963759391f8ed79fb2ba19c195b' not in script or not script.endswith(
    '"$tooling/governance/cli/gate.sh" "$PWD/dist" "$PWD/nexus-report"'
):
    raise ValueError('Revise a versão e o código de saída da auditoria.')
print('Template de consumidores, scripts shell e artifacts conferidos.')
