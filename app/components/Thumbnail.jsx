import { useState, useEffect } from 'react'
import thumbnailURL from "../utils/thumbnailURL"
import { checkVisible } from "../utils/helpers"
import { ThumbnailTypes } from "../utils/ThumbnailTypes"

// exists
const UNKNOWN = -1
const NOTEXIST = 0
const EXIST = 1

export default function Thumbnail(props) {
  var img, bottomBar
  if(props.url){
    // it exists, or so you claim..................
    img = <img src={ props.url } />
  } else {

    const [exists, setExists] = useState(UNKNOWN)
    var url = thumbnailURL(props.guid)

    var classes
    if(props.type === ThumbnailTypes.SEARCHRESULT){
      classes = "thumbnail hit-thumbnail"
    } else if(props.type === ThumbnailTypes.CMS){
      classes = "thumbnail cms-thumbnail"
     } else if(props.type === ThumbnailTypes.WATCHTHIS){
      classes = "thumbnail watch-thumbnail"
    } else if(props.type === ThumbnailTypes.RELATEDRECORDS){
      classes = "thumbnail related-thumbnail"
    } else {
      classes = "thumbnail show-thumbnail"
    }

    if(exists === EXIST){
      img = <img id={ props.guid } crossOrigin="anonymous" className="thumbnail" src={ url } />
      bottomBar = <img src="/video-slice.png" className="thumbnail-bar" />
    } else {
      if(props.mediaType == "Moving Image"){
        img = <img id={ props.guid } src="/VIDEO.png" className="thumbnail" />
      } else if(props.mediaType == "Sound") {
        img = <img id={ props.guid } src="/AUDIO.png" className="thumbnail" />
      } else {
        img = <img id={ props.guid } src="/NONE.png" className="thumbnail" />
      }
    }

    // load thumbnails when they're near the viewport
    useEffect(() => {
      var target = document.getElementById(props.guid)
      var observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if(exists === UNKNOWN){
            // do we know about it yet
            if (entry.isIntersecting) {
              // is it touching the viewport + 200px?

              // check if the file exists
              fetch(url, {method: "HEAD"}).then((resp) => {
                setExists(resp.ok ? EXIST : NOTEXIST)
              }).catch((err) => {
                setExists(NOTEXIST)
              })     
            }
          }

        })
      }, {
        root: null,
        rootMargin: "200px 0px 200px 0px",
        threshold: 0
      })

      if(target){
        observer.observe(target)
      }

    }, [])
  }

  let babyTitle
  if(props.babyTitle){
    babyTitle = <div className="baby-title">{ props.babyTitle }</div>
  }

  return (
    <div className={ classes }>
      { img }
      { bottomBar }
      { babyTitle }
    </div>
  )
}
