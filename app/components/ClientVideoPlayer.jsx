import { useState, useEffect } from "react"
import videojs from "video.js"
import "../styles/video-js.min.css"

import Thumbnail from "../components/Thumbnail"
import Captions from "../components/Captions"
import thumbnailURL from "../utils/thumbnailURL"
import { addSkipButtons, addADButton, skipPlayer, togglePlayer } from "../utils/playerHelpers"
import { truth, checkVisible } from "../utils/helpers"

export default function ClientVideoPlayer(props){
  if(!props.guid){
    return null
  }

  const [pippy, setPippy] = useState(false)

  var captions
  if(props.captionURL){
    // we received a caption url
    captions = <Captions src={ props.captionURL } />
  }

  useEffect(() => {
    setPippy(pippy)

    if(props.mediaURL && videojs.getAllPlayers().length == 0){

      const start = props.start
      const end = props.end
      // redo
      // if(truth(start) || truth(end)){
      //   console.log( 'found start or end!!', start, end )
      //   videojs.use("*", function(player) {
      //     return {
      //       setSource(srcObj, next) {
      //         next(null, srcObj)
      //       },
      //       duration(dur) {
      //         return end - start
      //       },
      //       currentTime(ct) {
      //         return Math.max(0, ct - start)
      //       },
      //       setCurrentTime(ct) {
      //         return Math.min(end, Math.max(start, ct + start))
      //       }
      //     }
      //   })
      // }

      videojs('vjs-player', {
        fluid: true,
        controls: true,
        responsive: true,
        width: 640,
        height: 480,
        controlBar: {
          // fake it!!
          pictureInPictureToggle: false
        }
      }, () => {

        // player is initialized

        videojs.log('I am ready for your video yes!')
        let player = videojs.players["vjs-player"]
        if(props.adHLSURL){

          // we received an audio desc URL
          addADButton(videojs, props.adHLSURL)

          const controlBar = player.getChild("controlBar")
          if ( !controlBar.getChild("ADMenuButton") ) {
            const children = controlBar.children()
            const captionsIndex = children.findIndex(c => c.name() === "SubsCapsButton")
            const insertIndex = captionsIndex !== -1 ? captionsIndex + 1 : children.length
            controlBar.addChild("ADMenuButton", {}, insertIndex)
          }
        }

        // always add em, never dont
        addSkipButtons(videojs)

        window.addEventListener('scroll', () => {
          let mediaContainer = document.getElementById("show-media")
          // we are allowed to pippy

          // this is the pippy we crave
          let pippyValue = !checkVisible(mediaContainer)

          // but is it the pippy we deserve?
          setPippy(pippyValue)
        })

        window.addEventListener('keydown', (e) => {
          let p = document.getElementById("vjs-player_html5_api")
          if(document.activeElement === p){
            // disable unless player element is focused
            if(e.code === "Space" || e.code === "ArrowLeft" || e.code === "ArrowRight"){
              // leave other keys functionality alone
              e.preventDefault()
              if(e.code === "Space"){
                togglePlayer(player)
              } else if(e.code === "ArrowLeft"){
                skipPlayer(player, -10)
              } else if(e.code === "ArrowRight"){
                skipPlayer(player, 10)
              }              
            }  
          }
        })

        // redo
        // if(truth(start) || truth(end)){
        //   player.on('loadedmetadata', () => player.currentTime(0))
        //   player.on('timeupdate', () => {
        //     if (player.currentTime() >= (end - start)) {
        //       console.log( 'enough!!!' )
        //       player.pause()
        //     }
        //   })
        // }

        // this.on('ended', function() {
          // videojs.log('whoa mama!!')
        // })
      })

    }
  })

  let playerClasses
  if(pippy){
    playerClasses = "video-player-container mini"
  } else {
    playerClasses = "video-player-container"
  }
  
  if(props.mediaURL){
    return (
      <div id="video-player-container" className={ playerClasses }>
        <video className="video-js" id="vjs-player" poster={ thumbnailURL(props.guid.guid) } controls preload="auto" width="640" height="480">
          <source type="application/x-mpegURL" src={ props.mediaURL || "/A_Colour_Box_512kb.mp4" } />
          { captions }
        </video>
      </div>
    )
  } else {
    return (
      <Thumbnail
        // we passed in a guid class instance to handle possible start/end time
        guid={ props.guid.guid }
        mediaType={ props.mediaType }
      />
    )
  }
}
