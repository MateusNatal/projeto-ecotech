// Logomarca EcoTech (arquivo enviado pelo autor)
export default function Logo({ height = 32, className = '' }) {
  return <img className={`logo ${className}`} src="./img/logo-ecotech.png" alt="EcoTech" style={{ height }} />
}
