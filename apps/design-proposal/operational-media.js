const timestamps = [
  [0, 'Central de atendimento'],
  [4, 'Entrada da equipe'],
  [8, 'Área de revisão'],
  [12, 'Pronto para a próxima etapa'],
];

export function operationalClip(description, { label = 'Vinheta da central de atendimento', className = '' } = {}) {
  return `<video controls playsinline preload="metadata" aria-label="${label}" aria-describedby="${description}"${className ? ` class="${className}"` : ''} src="/assets/revisao-operacional.webm">
    Seu navegador não oferece reprodução de vídeo.
  </video>`;
}

export const operationalTranscript = `<details class="nexus-video-transcript">
  <summary>Transcrição da vinheta</summary>
  <p>A câmera se aproxima de um pátio arborizado ao lado de um edifício envidraçado. Uma trilha instrumental acompanha a imagem ao longo dos 16 segundos, sem falas.</p>
  <ul>${timestamps.map(([second, title]) => `<li><strong>0:${String(second).padStart(2, '0')}</strong> · ${title}</li>`).join('')}</ul>
</details>`;
