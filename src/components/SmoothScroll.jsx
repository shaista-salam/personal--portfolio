import { useEffect } from 'react'

import Lenis from 'lenis'

function SmoothScroll() {

  useEffect(() => {

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let lenis = null

    function initializeScroll() {

      if (lenis) {

        lenis.destroy()

        lenis = null

      }

      // Respect accessibility preferences

      if (motionPreference.matches) return

      lenis = new Lenis({

        // Automatic animation frame management

        autoRaf: true,

        // Touchpad and mouse wheel smoothing

        smoothWheel: true,

        lerp: 0.22,

        wheelMultiplier: 1.25,

        // Preserve native touchscreen scrolling

        syncTouch: false,

        // Vertical scrolling

        orientation: 'vertical',

        gestureOrientation: 'vertical',

        // Support existing navigation links

        anchors: {
          offset: -90
        },

        // Preserve native scrolling inside text fields

        prevent: (node) =>
          node.tagName === 'TEXTAREA'

      })

    }

    initializeScroll()

    motionPreference.addEventListener(
      'change',
      initializeScroll
    )

    return () => {

      motionPreference.removeEventListener(
        'change',
        initializeScroll
      )

      lenis?.destroy()

    }

  }, [])

  return null

}

export default SmoothScroll