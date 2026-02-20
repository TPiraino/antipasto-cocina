const WHATSAPP_URL =
  'https://wa.me/5491100000000?text=Hola!%20Quiero%20consultar%20por%20los%20servicios%20de%20Antipasto%20Cocina'

export default function WhatsAppButton(): React.ReactElement {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg transition-transform hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.132 6.742 3.052 9.376L1.056 31.2l6.012-1.97A15.89 15.89 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.31 22.594c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.322-5.66-1.216-4.752-1.966-7.808-6.8-8.044-7.114-.228-.314-1.868-2.488-1.868-4.748s1.182-3.37 1.6-3.83c.39-.426.856-.534 1.14-.534.282 0 .566.004.812.014.262.012.612-.098.958.73.358.856 1.216 2.96 1.322 3.176.108.216.18.468.036.752-.142.29-.214.468-.426.722-.214.254-.45.566-.642.76-.214.214-.436.448-.188.878.248.43 1.104 1.82 2.372 2.95 1.63 1.45 3.004 1.898 3.432 2.112.43.214.678.18.928-.108.254-.29 1.072-1.25 1.358-1.678.284-.43.57-.356.958-.214.39.142 2.49 1.176 2.916 1.39.43.214.714.322.818.498.108.18.108 1.026-.282 2.126z" />
      </svg>
    </a>
  )
}
