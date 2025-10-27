import './Layout.css'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { db } from '../firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'

export default function Flexbox() {
  const {id} = useParams()
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchNote() {
      try {
        const q = query(
          collection(db, "notes"),
          where("slug", "==", id),
        )
        const snapshot = await getDocs(q)

        if (!snapshot.empty) {
          setNote(snapshot.docs[0].data())
        } else {
          console.warn("找不到資料!")
        }
      } catch (err) {
        console.error("讀取筆記錯誤:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id])

  if (loading) return <p>載入中...</p>
  if (!note) return <p>找不到這個筆記 😢</p>

  return (
    <div className='container'>
      <h2>{note.title}</h2>
      <p>{note.description}</p>
      {note.sections?.map((section, i) => (
        <section key={i}>
          <h3>{section.title}</h3>

          <div className='content'>
            {section.items?.map((item, j) => (
              <div className='items' key={j}>
                <h4>{item.subtitle}</h4>
                {item.content && (
                  <ul>
                    {item.content.map((line, k) => (
                      <li key={k}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}


