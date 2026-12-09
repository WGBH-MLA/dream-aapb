import Record from "../classes/Record"
import NiceItem from "./NiceItem"

export default function RelatedRecords(props){
  let records = props.records ? props.records.map((record) => new Record(record)) : []
  let niceItems = records.map((record,i) => {
    return <NiceItem
      key={i+record.guid} 
      guid={ record.guid } 
      itemURL={ `/catalog/${ record.guid }` } 
      title={ record.title }
      classes={ ["marleft"] }
    />
  })
  return (
    <div className="related-records-container">
      <div className="related-records smartop">
        { niceItems }
      </div>
    </div>
  )
}
