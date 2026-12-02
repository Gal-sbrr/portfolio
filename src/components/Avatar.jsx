import { useState } from 'react'

// Mostra a foto de perfil. Se o arquivo não existir, exibe a inicial do nome.
export default function Avatar({ src, nome }) {
  const [erro, setErro] = useState(false)

  if (erro) {
    return (
      <div className="avatar avatar--inicial" aria-label={`Foto de ${nome}`}>
        {nome.charAt(0)}
      </div>
    )
  }

  return (
    <img
      className="avatar"
      src={src}
      alt={`Foto de perfil de ${nome}`}
      onError={() => setErro(true)}
    />
  )
}
