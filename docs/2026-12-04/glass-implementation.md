# Optical-glass implementation

The accompanying CSS and browser script are the actual visual source additions, not an image of working controls. They target the existing Jibril shell/card markup and require the base application styles and shared tokens. They are not a standalone app, cloud integration or installer. The CSS contains the Home composition and shared material layer; the script manages accent colour, saved appearance and bounded pointer spring behaviour. No network calls are added.

A Home/resource card may follow the mouse by at most1.6pixels, with spring damping and a finite settling threshold. Focus, pointerdown, blur, tab hiding, touch/coarse pointers and reduced motion cancel movement. Chat and terminal coordinates are never dragged or tilted. Navigation lens motion remains the existing single selection element.

Typography uses the existing licensed self-hosted Inter face with system fallbacks. Provider logos, font binaries and terminal vendor dependencies are not republished with this snippet. The parent repository licence remains in force.

The private runtime source snapshot and candidate-only approval changes are kept in Blackforge; this public package contains only visual source and sanitized research.
