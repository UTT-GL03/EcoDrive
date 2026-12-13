import { useState, useEffect } from 'react'
import FolderCard from '../components/FolderCard'
import FileCard from '../components/FileCard'

function RootPage() {

  const [items, setItems] = useState([])
  const [nextBookmark, setNextBookmark] = useState()
  const [requestedBookmark, setRequestedBookmark] = useState()
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5984/ecodrive/_find', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selector: { parent: "/", created: { "$gt": null } },
          sort: [{ created: "desc" }],
          fields: [ "_id", "created", "type", "filename", "parent", "size"],
          bookmark: requestedBookmark,
          limit: 24
        })
    }).then(x=>x.json())
      .then(data=>{
        setItems(prev => {
          const seen = new Set(prev.filter(d => d.type === 'folder').map(d => d.filename))
          return [...prev, ...data.docs.filter(d => d.type !== 'folder' || (!seen.has(d.filename) && seen.add(d.filename)))]
        })
        setNextBookmark(data.bookmark)
        setHasMore(data.docs.length === 24)
      })
   }, [requestedBookmark])

  return (
    <>
      <input type="search" placeholder="Chercher un document..." />
      <h2>Racine</h2>
      <div className="files">
        {items.map((doc, i) =>
          doc.type === 'folder'
            ? <FolderCard key={doc._id || i} path={`/${doc.filename}/`} />
            : <FileCard {...doc} key={doc._id || i} />
        )}
      </div>
      {hasMore && (
        <button type="submit" onClick={ () => setRequestedBookmark(nextBookmark) }>
        Suivant
        </button>
      )}
    </>
  )
}

export default RootPage
