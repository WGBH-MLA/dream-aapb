import Record from "../classes/Record"
import { ThumbnailTypes } from "../utils/ThumbnailTypes"
import Thumbnail from "../components/Thumbnail"

export default function RelatedRecords(props){
  let records = props.records ? props.records.map((record) => new Record(record)) : []
  let relatedRecords = records.map((record,i) => {
    return <RelatedRecord
      key={ i+record.guid }
      
      // coming straight from es so no point in using Guid class
      guid={ record.guid }
      mediaType={ record.media_type }
      itemURL={ `/catalog/${ record.guid }` }
      title={ record.title }
    />
  })
  return (
    <div className="related-records-container">
      <div className="related-records smartop">
        { relatedRecords }
      </div>
    </div>
  )
}


function RelatedRecord(props){
  return (
    <a className="related-record" href={ props.itemURL }>
      <Thumbnail type={ ThumbnailTypes.RELATEDRECORDS } guid={ props.guid } mediaType={ props.mediaType } />
      <div className="related-record-title">{ props.title }</div>
    </a>
  )
}
