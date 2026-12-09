import { truth, normalizeGuid, findOneByAndTruncate } from "../utils/helpers"

export default class Guid {
  constructor(raw){
    if( !truth(raw) ){ throw `THIS IS NOT A GUID: ${raw}` }

    let guid, timeframe
    let parts = []
    this.rawGuid = raw
    if(raw.includes("?")){
      // this is to account for guids in records/etc blocks that have timeframe baked in (collection featured items)

      // url params included
      parts = raw.split("?")
      guid = parts[0]
      timeframe = parts[1]

      let times
      console.log( 'FUCK!', timeframe )
      if(timeframe.includes("&")){
        // probably better to use actual URLParams for this in case of more params
        times = timeframe.split("&")
        this.start = findOneByAndTruncate("start=", times)
        this.end = findOneByAndTruncate("end=", times)
      }

    } else {
      guid = raw
    }

    this.raw = raw
    this.guid = normalizeGuid(guid)
    this.guid_timeframe = `${guid}?${timeframe}`
  }
}

// http://localhost:4000/catalog/cpb-aacip-b74fa8da087?start=8211.18&end=8568.1
