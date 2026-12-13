import { Link } from 'react-router-dom'
import { folderName } from '../utils'

function FolderCard({ path }) {
  const cleanPath = path.replace(/^\/|\/$/g, '')
  const label = cleanPath.split('/').pop()
  return (
    <Link to={`/folder/${cleanPath}`} className="plain-link">
      <article className="folder">
        <div className="icon">📁</div>
        <p>{label}</p>
      </article>
    </Link>
  )
}

export default FolderCard