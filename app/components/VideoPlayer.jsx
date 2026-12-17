import { Suspense, lazy, useEffect, useState } from "react"
import ClientOnly from "./ClientOnly"

let ClientVideoPlayer = lazy(() => import("./ClientVideoPlayer"));
export default function VideoPlayer(props){
  return (
    <>
      <ClientOnly>
        <Suspense fallback="Loading...">
          <ClientVideoPlayer
            guid={ props.guid }
            start={ props.start }
            end={ props.end }
            title={ props.title }
            mediaURL={ props.mediaURL }
            mediaType={ props.mediaType }
            adHLSURL={ props.adHLSURL }
            captionURL={ props.captionURL }
          />
        </Suspense>
      </ClientOnly>
    </>
  )
}
