import Record from "../classes/Record"
import Thumbnail from "../components/Thumbnail"
import { ThumbnailTypes } from "../utils/ThumbnailTypes"

export default function WatchThis(props){
  let records = props.records ? props.records.map((record) => new Record(record)) : []
  let watchies = records.map((record) => <WatchItem guid={ record.guid } mediaType={ record.media_type } title={ record.title } />)
  return (
    <div className="watch-this">
      <div className="watch-this-content smartop">
        { watchies }
      </div>
    </div>
  )
}

function WatchItem(props){
  return (
    <div className="watch-item">
      <Thumbnail
        guid={ props.guid }
        mediaType={ props.mediaType }
        type={ ThumbnailTypes.WATCHTHIS }
      />
    </div>
  )
}
