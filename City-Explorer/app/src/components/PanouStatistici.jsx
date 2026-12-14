import { useEffect, useState } from 'react'
import { getStatistici } from '../api/statistici.js'

export default function PanouStatistici() {
  const [prag, setPrag] = useState('3')
  const [tara, setTara] = useState('')
  const [date, setDate] = useState(null)
  const [eroare, setEroare] = useState(null)

  useEffect(() => {
    async function incarca() {
      try {
        setEroare(null)
        const rezultat = await getStatistici(prag, tara.trim())
        setDate(rezultat)
      } catch (err) {
        setEroare(err.message)
      }
    }

    incarca()
  }, [prag, tara])

  return (
    <section className="panou">
      <h2>Statistici</h2>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <label>
          Cel puțin{' '}
          <input
            type="number"
            min="1"
            value={prag}
            onChange={(e) => setPrag(e.target.value)}
          />{' '}
          zile
        </label>

        <label>
          Țara{' '}
          <input
            type="text"
            placeholder="toate"
            value={tara}
            onChange={(e) => setTara(e.target.value)}
            style={{ width: '120px' }}
          />
        </label>
      </div>

      {eroare && (
        <p className="stare eroare" style={{ marginTop: '0.7rem', marginBottom: 0 }}>
          Statistici indisponibile: {eroare}
        </p>
      )}

      {!eroare && date && (
        date.destinatii === 0 ? (
          <p className="gol" style={{ marginTop: '0.7rem', marginBottom: 0 }}>
            Nicio destinație nu corespunde filtrului.
          </p>
        ) : (
          <ul>
            <li>Destinații: {date.destinatii}</li>
            <li>Total zile: {date.zile}</li>
            <li>Media: {date.medie} zile</li>
          </ul>
        )
      )}
    </section>
  )
}
